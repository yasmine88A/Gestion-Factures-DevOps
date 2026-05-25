package ma.facturation.service;

import ma.facturation.dto.FactureResponse;
import ma.facturation.dto.dashboard.AdminDashboardStatsResponse;
import ma.facturation.dto.dashboard.ChartPointDto;
import ma.facturation.dto.dashboard.UserDashboardStatsResponse;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.model.Role;
import ma.facturation.repository.ClientRepository;
import ma.facturation.repository.InvoiceRepository;
import ma.facturation.security.AuthenticatedUser;
import ma.facturation.security.CompanyContext;
import ma.facturation.security.SecurityUtils;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.YearMonth;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private static final DateTimeFormatter MOIS_FMT =
            DateTimeFormatter.ofPattern("MMM yy", Locale.FRENCH);

    private final InvoiceRepository invoiceRepository;
    private final ClientRepository clientRepository;

    public DashboardService(InvoiceRepository invoiceRepository, ClientRepository clientRepository) {
        this.invoiceRepository = invoiceRepository;
        this.clientRepository = clientRepository;
    }

    public UserDashboardStatsResponse userStats() {
        List<Invoice> invoices = invoicesForCurrentUser();
        UserDashboardStatsResponse stats = new UserDashboardStatsResponse();
        stats.setTotalFactures(invoices.size());
        stats.setFacturesEnAttente(countByStatus(invoices, InvoiceStatus.EN_ATTENTE));
        stats.setFacturesPayees(countByStatus(invoices, InvoiceStatus.PAYEE));
        stats.setFacturesRejetees(countByStatus(invoices, InvoiceStatus.REJETEE));
        stats.setTotalEmis(invoices.stream().mapToDouble(i -> safe(i.getTotalTtc())).sum());
        stats.setRecentFactures(invoices.stream()
                .sorted(Comparator.comparing(Invoice::getDateCreation, Comparator.nullsLast(Comparator.reverseOrder())))
                .limit(5)
                .map(FactureResponse::from)
                .toList());
        return stats;
    }

    public AdminDashboardStatsResponse adminStats() {
        String companyId = CompanyContext.getRequiredCompanyId();
        List<Invoice> invoices = invoiceRepository.findByCompanyIdOrderByDateCreationDesc(companyId);
        AdminDashboardStatsResponse stats = new AdminDashboardStatsResponse();
        stats.setTotalFactures(invoices.size());
        stats.setTotalClients(clientRepository.findByCompanyId(companyId).size());
        List<Invoice> payees = invoices.stream().filter(i -> i.getStatut() == InvoiceStatus.PAYEE).toList();
        stats.setTotalEncaisse(payees.stream().mapToDouble(i -> safe(i.getTotalTtc())).sum());
        stats.setFacturesEnAttente(countByStatus(invoices, InvoiceStatus.EN_ATTENTE));
        stats.setFacturesRejetees(countByStatus(invoices, InvoiceStatus.REJETEE));
        stats.setMontantMoyen(invoices.isEmpty() ? 0
                : invoices.stream().mapToDouble(i -> safe(i.getTotalTtc())).sum() / invoices.size());
        stats.setRecentFacturesEnAttente(invoices.stream()
                .filter(i -> i.getStatut() == InvoiceStatus.EN_ATTENTE)
                .sorted(Comparator.comparing(Invoice::getDateCreation, Comparator.nullsLast(Comparator.reverseOrder())))
                .limit(5)
                .map(FactureResponse::from)
                .toList());
        return stats;
    }

    public List<ChartPointDto> monthlyRevenue() {
        List<Invoice> payees = invoicesForAdmin().stream()
                .filter(i -> i.getStatut() == InvoiceStatus.PAYEE)
                .toList();
        return last12Months().stream()
                .map(ym -> {
                    double total = payees.stream()
                            .filter(i -> inMonth(paymentInstant(i), ym))
                            .mapToDouble(i -> safe(i.getTotalTtc()))
                            .sum();
                    return ChartPointDto.monthAmount(formatMonth(ym), round2(total));
                })
                .toList();
    }

    public List<ChartPointDto> invoicesByStatus() {
        List<Invoice> invoices = invoicesForAdmin();
        long payees = countByStatus(invoices, InvoiceStatus.PAYEE);
        long attente = countByStatus(invoices, InvoiceStatus.EN_ATTENTE);
        long rejetees = countByStatus(invoices, InvoiceStatus.REJETEE);
        List<ChartPointDto> result = new ArrayList<>();
        if (payees > 0) result.add(ChartPointDto.status("Payées", payees, "#059669"));
        if (attente > 0) result.add(ChartPointDto.status("En attente", attente, "#D97706"));
        if (rejetees > 0) result.add(ChartPointDto.status("Rejetées", rejetees, "#dc2626"));
        return result;
    }

    public List<ChartPointDto> invoicesTrend() {
        List<Invoice> invoices = invoicesForAdmin();
        Map<YearMonth, Long> counts = invoices.stream()
                .filter(i -> i.getDateCreation() != null)
                .collect(Collectors.groupingBy(
                        i -> YearMonth.from(i.getDateCreation().atZone(ZoneId.systemDefault())),
                        Collectors.counting()));

        return last12Months().stream()
                .map(ym -> ChartPointDto.monthCount(formatMonth(ym), counts.getOrDefault(ym, 0L)))
                .toList();
    }

    private List<Invoice> invoicesForCurrentUser() {
        String companyId = CompanyContext.getRequiredCompanyId();
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();
        if (auth.getRole() == Role.ADMIN) {
            return invoiceRepository.findByCompanyIdOrderByDateCreationDesc(companyId);
        }
        return invoiceRepository.findByCompanyIdAndCreatedByOrderByDateCreationDesc(companyId, auth.getUid());
    }

    private List<Invoice> invoicesForAdmin() {
        return invoiceRepository.findByCompanyIdOrderByDateCreationDesc(CompanyContext.getRequiredCompanyId());
    }

    private static long countByStatus(List<Invoice> invoices, InvoiceStatus status) {
        return invoices.stream().filter(i -> i.getStatut() == status).count();
    }

    private static double safe(Double v) {
        return v == null ? 0.0 : v;
    }

    private static double round2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }

    private static List<YearMonth> last12Months() {
        YearMonth now = YearMonth.now();
        List<YearMonth> months = new ArrayList<>();
        for (int i = 11; i >= 0; i--) {
            months.add(now.minusMonths(i));
        }
        return months;
    }

    private static String formatMonth(YearMonth ym) {
        return ym.atDay(1).format(MOIS_FMT);
    }

    private static boolean inMonth(Instant instant, YearMonth ym) {
        if (instant == null) return false;
        YearMonth invoiceMonth = YearMonth.from(instant.atZone(ZoneId.systemDefault()));
        return invoiceMonth.equals(ym);
    }

    private static Instant paymentInstant(Invoice invoice) {
        if (invoice.getDateEncaissement() != null) {
            return invoice.getDateEncaissement();
        }
        return invoice.getDateCreation();
    }
}
