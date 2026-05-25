package ma.facturation.service;

import ma.facturation.dto.CalculationResult;
import ma.facturation.dto.FactureRequest;
import ma.facturation.dto.FactureResponse;
import ma.facturation.dto.PaymentRequest;
import ma.facturation.model.Client;
import ma.facturation.model.Devise;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceLine;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.model.Role;
import ma.facturation.repository.ClientRepository;
import ma.facturation.repository.InvoiceRepository;
import ma.facturation.repository.UserRepository;
import ma.facturation.security.AuthenticatedUser;
import ma.facturation.security.CompanyContext;
import ma.facturation.security.SecurityUtils;
import ma.facturation.util.SignatureUtils;
import org.springframework.http.HttpStatus;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@Service
public class InvoiceService {

    private static final Logger log = LoggerFactory.getLogger(InvoiceService.class);
    private static final int MAX_SIGNATURE_LENGTH = 700_000;

    private final InvoiceRepository invoiceRepository;
    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final InvoiceCalculationService calculationService;
    private final NotificationService notificationService;
    private final EmailService emailService;
    private final InvoiceQrPayloadService qrPayloadService;
    private final InvoicePdfService invoicePdfService;
    private final SettingsService settingsService;

    public InvoiceService(
            InvoiceRepository invoiceRepository,
            ClientRepository clientRepository,
            UserRepository userRepository,
            InvoiceCalculationService calculationService,
            NotificationService notificationService,
            EmailService emailService,
            InvoiceQrPayloadService qrPayloadService,
            InvoicePdfService invoicePdfService,
            SettingsService settingsService) {
        this.invoiceRepository = invoiceRepository;
        this.clientRepository = clientRepository;
        this.userRepository = userRepository;
        this.calculationService = calculationService;
        this.notificationService = notificationService;
        this.emailService = emailService;
        this.qrPayloadService = qrPayloadService;
        this.invoicePdfService = invoicePdfService;
        this.settingsService = settingsService;
    }

    public List<FactureResponse> listForCurrentUser() {
        String companyId = CompanyContext.getRequiredCompanyId();
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();
        List<Invoice> invoices = auth.getRole() == Role.ADMIN
                ? invoiceRepository.findByCompanyIdOrderByDateCreationDesc(companyId)
                : invoiceRepository.findByCompanyIdAndCreatedByOrderByDateCreationDesc(companyId, auth.getUid());
        return invoices.stream().map(FactureResponse::from).toList();
    }

    public FactureResponse getById(String id) {
        return toResponse(getEntityWithAccess(id));
    }

    public Map<String, String> nextNumero() {
        return Map.of("numero", generateNextNumero());
    }

    public CalculationResult preview(FactureRequest request) {
        validateArticles(request);
        return calculationService.calculate(
                request.getArticles(),
                request.getMethodeCalcul(),
                request.getRemiseGlobale());
    }

    public FactureResponse create(FactureRequest request) {
        String uid = SecurityUtils.getCurrentUid();
        verifyClientAccess(request.getClientId(), uid);
        validateArticles(request);

        CalculationResult calc = calculationService.calculate(
                request.getArticles(),
                request.getMethodeCalcul(),
                request.getRemiseGlobale());
        List<InvoiceLine> lines = calculationService.toInvoiceLines(
                request.getArticles(),
                request.getMethodeCalcul(),
                request.getRemiseGlobale());

        Invoice invoice = new Invoice();
        invoice.setNumero(generateNextNumero());
        invoice.setDateCreation(request.getDateCreation() != null
                ? Instant.ofEpochMilli(request.getDateCreation())
                : Instant.now());
        invoice.setClientId(request.getClientId());
        invoice.setArticles(lines);
        invoice.setMethodeCalcul(request.getMethodeCalcul());
        invoice.setRemiseGlobale(request.getRemiseGlobale() != null ? request.getRemiseGlobale() : 0.0);
        invoice.setTotalHt(calc.getTotalHt());
        invoice.setTva(calc.getTva());
        invoice.setTotalTtc(calc.getTotalTtc());
        invoice.setStatut(InvoiceStatus.EN_ATTENTE);
        invoice.setCreatedBy(uid);
        invoice.setCompanyId(CompanyContext.getRequiredCompanyId());
        applyDeviseFields(invoice, request);

        Invoice saved = invoiceRepository.save(invoice);
        saved.setQrPayload(qrPayloadService.build(saved));
        saved = invoiceRepository.save(saved);
        notificationService.notifyAdminsFactureCreated(saved);
        return FactureResponse.from(saved);
    }

    public FactureResponse saveSignature(String id, String signatureData) {
        if (signatureData == null || signatureData.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Signature vide");
        }
        if (signatureData.length() > MAX_SIGNATURE_LENGTH) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Signature trop volumineuse (max 500 Ko)");
        }
        Invoice invoice = getEntityWithAccess(id);
        ensureModifiable(invoice);
        if (invoice.getSignatureData() != null && !invoice.getSignatureData().isBlank()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Cette facture est déjà signée électroniquement");
        }
        String trimmed = signatureData.trim();
        invoice.setSignatureData(trimmed);
        invoice.setSignedAt(Instant.now());
        invoice.setSignedBy(SecurityUtils.getCurrentUid());
        invoice.setSignatureHash(SignatureUtils.sha256(trimmed));
        return toResponse(invoiceRepository.save(invoice));
    }

    public FactureResponse update(String id, FactureRequest request) {
        Invoice invoice = getEntityWithAccess(id);
        ensureModifiable(invoice);

        verifyClientAccess(request.getClientId(), invoice.getCreatedBy());
        validateArticles(request);

        CalculationResult calc = calculationService.calculate(
                request.getArticles(),
                request.getMethodeCalcul(),
                request.getRemiseGlobale());
        List<InvoiceLine> lines = calculationService.toInvoiceLines(
                request.getArticles(),
                request.getMethodeCalcul(),
                request.getRemiseGlobale());

        invoice.setClientId(request.getClientId());
        if (request.getDateCreation() != null) {
            invoice.setDateCreation(Instant.ofEpochMilli(request.getDateCreation()));
        }
        invoice.setArticles(lines);
        invoice.setMethodeCalcul(request.getMethodeCalcul());
        invoice.setRemiseGlobale(request.getRemiseGlobale() != null ? request.getRemiseGlobale() : 0.0);
        invoice.setTotalHt(calc.getTotalHt());
        invoice.setTva(calc.getTva());
        invoice.setTotalTtc(calc.getTotalTtc());
        applyDeviseFields(invoice, request);
        invoice.setQrPayload(qrPayloadService.build(invoice));

        return FactureResponse.from(invoiceRepository.save(invoice));
    }

    public void delete(String id) {
        Invoice invoice = getEntityWithAccess(id);
        notificationService.deleteForFacture(id);
        invoiceRepository.delete(invoice);
    }

    public FactureResponse validate(String id) {
        ensureAdmin();
        Invoice invoice = getEntityInCompany(id);
        if (invoice.getStatut() != InvoiceStatus.EN_ATTENTE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Seules les factures en attente peuvent être validées");
        }
        invoice.setStatut(InvoiceStatus.PAYEE);
        invoice.setValidatedByAdmin(SecurityUtils.getCurrentUid());
        invoice.setDateValidation(Instant.now());
        invoice.setDateEncaissement(Instant.now());
        invoice.setQrPayload(qrPayloadService.build(invoice));
        Invoice saved = invoiceRepository.save(invoice);
        notificationService.notifyCreatorValidated(saved);
        Client client = clientRepository.findById(saved.getClientId()).orElse(null);
        dispatchInvoiceEmail(saved, client, SecurityUtils.getCurrentUid());
        return FactureResponse.from(invoiceRepository.findById(saved.getId()).orElse(saved));
    }

    public FactureResponse sendByEmail(String id) {
        Invoice invoice = getEntityWithAccess(id);
        if (invoice.getStatut() != InvoiceStatus.PAYEE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Seules les factures payées peuvent être envoyées par email");
        }
        if (!emailService.isMailEnabled()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Envoi email désactivé (MAIL_ENABLED=false)");
        }
        Client client = clientRepository.findById(invoice.getClientId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Client introuvable"));
        if (client.getEmail() == null || client.getEmail().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Le client n'a pas d'adresse email");
        }

        byte[] pdf = invoicePdfService.generatePdf(invoice, client, settingsService.getSettings());
        try {
            emailService.sendInvoiceWithPdf(invoice, client, pdf);
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Échec envoi email : " + e.getMessage());
        }

        invoice.setEmailSentAt(Instant.now());
        invoice.setEmailSentTo(client.getEmail().trim());
        invoice.setEmailSentBy(SecurityUtils.getCurrentUid());
        return FactureResponse.from(invoiceRepository.save(invoice));
    }

    private void dispatchInvoiceEmail(Invoice invoice, Client client, String sentBy) {
        if (client == null || client.getEmail() == null || client.getEmail().isBlank()) {
            return;
        }
        if (!emailService.isMailEnabled()) {
            return;
        }
        try {
            byte[] pdf = invoicePdfService.generatePdf(invoice, client, settingsService.getSettings());
            emailService.sendInvoiceWithPdf(invoice, client, pdf);
            invoice.setEmailSentAt(Instant.now());
            invoice.setEmailSentTo(client.getEmail().trim());
            invoice.setEmailSentBy(sentBy);
            invoiceRepository.save(invoice);
        } catch (Exception e) {
            log.error("Échec envoi email facture {} : {}", invoice.getNumero(), e.getMessage());
        }
    }

    public FactureResponse reject(String id, String motif) {
        ensureAdmin();
        Invoice invoice = getEntityInCompany(id);
        if (invoice.getStatut() != InvoiceStatus.EN_ATTENTE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Seules les factures en attente peuvent être rejetées");
        }
        invoice.setStatut(InvoiceStatus.REJETEE);
        invoice.setMotifRejet(motif != null && !motif.isBlank() ? motif.trim() : null);
        invoice.setQrPayload(qrPayloadService.build(invoice));
        Invoice saved = invoiceRepository.save(invoice);
        notificationService.notifyCreatorRejected(saved);
        return FactureResponse.from(saved);
    }

    public FactureResponse updatePayment(String id, PaymentRequest request) {
        Invoice invoice = getEntityWithAccess(id);
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();

        if (request.getDateDepot() != null) {
            invoice.setDateDepot(Instant.ofEpochMilli(request.getDateDepot()));
        }
        if (request.getTypeVirement() != null) {
            invoice.setTypeVirement(request.getTypeVirement().isBlank() ? null : request.getTypeVirement().trim());
        }

        if (auth.getRole() == Role.ADMIN) {
            if (request.getStatut() != null) {
                invoice.setStatut(request.getStatut());
            }
            if (request.getDateEncaissement() != null) {
                invoice.setDateEncaissement(Instant.ofEpochMilli(request.getDateEncaissement()));
            } else if (request.getStatut() == InvoiceStatus.PAYEE && invoice.getDateEncaissement() == null) {
                invoice.setDateEncaissement(Instant.now());
            }
        }

        invoice.setQrPayload(qrPayloadService.build(invoice));
        return FactureResponse.from(invoiceRepository.save(invoice));
    }

    private String generateNextNumero() {
        String companyId = CompanyContext.getRequiredCompanyId();
        int year = java.time.Year.now().getValue();
        String prefix = "FAC-" + year + "-";
        int max = invoiceRepository.findByCompanyIdAndNumeroStartingWith(companyId, prefix).stream()
                .map(Invoice::getNumero)
                .map(n -> n.substring(prefix.length()))
                .filter(s -> s.matches("\\d+"))
                .mapToInt(Integer::parseInt)
                .max()
                .orElse(0);
        String numero;
        do {
            max++;
            numero = prefix + String.format("%04d", max);
        } while (invoiceRepository.existsByCompanyIdAndNumero(companyId, numero));
        return numero;
    }

    private Invoice getEntityInCompany(String id) {
        String companyId = CompanyContext.getRequiredCompanyId();
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Facture introuvable"));
        if (invoice.getCompanyId() != null && !companyId.equals(invoice.getCompanyId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Facture introuvable");
        }
        return invoice;
    }

    private Invoice getEntityWithAccess(String id) {
        Invoice invoice = getEntityInCompany(id);
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();
        if (auth.getRole() != Role.ADMIN && !invoice.getCreatedBy().equals(auth.getUid())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Accès refusé à cette facture");
        }
        return invoice;
    }

    private void verifyClientAccess(String clientId, String userUid) {
        String companyId = CompanyContext.getRequiredCompanyId();
        Client client = clientRepository.findById(clientId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Client introuvable"));
        if (client.getCompanyId() != null && !companyId.equals(client.getCompanyId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Client introuvable");
        }
        AuthenticatedUser auth = SecurityUtils.getCurrentUser();
        if (auth.getRole() != Role.ADMIN && !client.getCreatedBy().equals(userUid)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Client non accessible");
        }
    }

    private void ensureModifiable(Invoice invoice) {
        if (invoice.getStatut() != InvoiceStatus.EN_ATTENTE) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Seules les factures en attente peuvent être modifiées");
        }
    }

    private void ensureAdmin() {
        if (SecurityUtils.getCurrentUser().getRole() != Role.ADMIN) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Réservé aux administrateurs");
        }
    }

    private void validateArticles(FactureRequest request) {
        if (request.getArticles() == null || request.getArticles().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Au moins une ligne d'article est requise");
        }
    }

    private void applyDeviseFields(Invoice invoice, FactureRequest request) {
        Devise devise = resolveDevise(request.getDevise());
        invoice.setDevise(devise);
        if (request.getTauxChange() != null) {
            if (request.getTauxChange() <= 0) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Le taux de change doit être positif");
            }
            invoice.setTauxChange(request.getTauxChange());
        } else if (devise == Devise.MAD) {
            invoice.setTauxChange(null);
        }
    }

    private Devise resolveDevise(String deviseStr) {
        if (deviseStr == null || deviseStr.isBlank()) {
            return settingsService.getSettings().effectiveDeviseDefaut();
        }
        if (!Devise.isValid(deviseStr)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Devise non supportée. Valeurs autorisées : MAD, EUR, USD");
        }
        return Devise.fromString(deviseStr);
    }

    private FactureResponse toResponse(Invoice invoice) {
        FactureResponse dto = FactureResponse.from(invoice);
        if (invoice.getSignedBy() != null) {
            userRepository.findById(invoice.getSignedBy()).ifPresent(user -> {
                String label = user.getNom() != null && !user.getNom().isBlank()
                        ? user.getNom()
                        : user.getEmail();
                dto.setSignedByName(label);
            });
        }
        return dto;
    }

}
