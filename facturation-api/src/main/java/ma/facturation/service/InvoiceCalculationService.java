package ma.facturation.service;

import ma.facturation.dto.CalculationResult;
import ma.facturation.dto.InvoiceLineRequest;
import ma.facturation.model.Category;
import ma.facturation.model.InvoiceLine;
import ma.facturation.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class InvoiceCalculationService {

    private static final double TVA_GLOBALE = 0.2;

    private final CategoryRepository categoryRepository;

    public InvoiceCalculationService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public CalculationResult calculate(List<InvoiceLineRequest> articleRequests, int methodeCalcul, Double remiseGlobale) {
        return switch (methodeCalcul) {
            case 1 -> method1(articleRequests);
            case 2 -> method2(articleRequests);
            case 3 -> method3(articleRequests, remiseGlobale);
            case 4 -> method4(articleRequests);
            default -> throw new IllegalArgumentException("Méthode de calcul invalide: " + methodeCalcul);
        };
    }

    public List<InvoiceLine> toInvoiceLines(List<InvoiceLineRequest> requests, int methodeCalcul, Double remiseGlobale) {
        CalculationResult result = calculate(requests, methodeCalcul, remiseGlobale);
        List<InvoiceLine> lines = new ArrayList<>();
        for (int i = 0; i < requests.size(); i++) {
            InvoiceLineRequest req = requests.get(i);
            InvoiceLine line = new InvoiceLine();
            line.setArticleId(emptyToNull(req.getArticleId()));
            line.setDesignation(req.getDesignation().trim());
            line.setQte(req.getQte());
            line.setPrixUnitaire(req.getPrixUnitaire());
            line.setRemise(req.getRemise() != null ? req.getRemise() : 0.0);
            line.setCategorieId(emptyToNull(req.getCategorieId()));
            if (result.getArticles() != null && i < result.getArticles().size()) {
                line.setTotalLigne(result.getArticles().get(i).getTotalLigne());
            } else {
                line.setTotalLigne(req.getQte() * req.getPrixUnitaire());
            }
            lines.add(line);
        }
        return lines;
    }

    private CalculationResult method1(List<InvoiceLineRequest> articles) {
        List<InvoiceLine> lines = buildBaseLines(articles, false);
        double totalHt = lines.stream().mapToDouble(l -> l.getTotalLigne()).sum();
        double tva = totalHt * TVA_GLOBALE;
        return CalculationResult.of(lines, totalHt, tva, totalHt + tva);
    }

    private CalculationResult method2(List<InvoiceLineRequest> articles) {
        List<InvoiceLine> lines = new ArrayList<>();
        for (InvoiceLineRequest a : articles) {
            double qte = safe(a.getQte());
            double prix = safe(a.getPrixUnitaire());
            double remise = clampPercent(a.getRemise());
            double totalLigne = qte * prix * (1 - remise / 100.0);
            lines.add(lineFrom(a, totalLigne, remise));
        }
        double totalHt = lines.stream().mapToDouble(InvoiceLine::getTotalLigne).sum();
        double tva = totalHt * TVA_GLOBALE;
        return CalculationResult.of(lines, totalHt, tva, totalHt + tva);
    }

    private CalculationResult method3(List<InvoiceLineRequest> articles, Double remiseGlobale) {
        List<InvoiceLine> lines = buildBaseLines(articles, false);
        double totalHt = lines.stream().mapToDouble(InvoiceLine::getTotalLigne).sum();
        double remisePct = clampPercent(remiseGlobale);
        double remiseMontant = totalHt * (remisePct / 100.0);
        double baseTva = totalHt - remiseMontant;
        double tva = baseTva * TVA_GLOBALE;
        return CalculationResult.of(lines, totalHt, tva, baseTva + tva, remiseMontant);
    }

    private CalculationResult method4(List<InvoiceLineRequest> articles) {
        Map<String, Category> catMap = loadCategoryMap();
        List<InvoiceLine> lines = new ArrayList<>();
        double totalHt = 0;
        double totalTva = 0;

        for (InvoiceLineRequest a : articles) {
            double qte = safe(a.getQte());
            double prix = safe(a.getPrixUnitaire());
            double totalLigne = qte * prix;
            Category cat = a.getCategorieId() != null ? catMap.get(a.getCategorieId()) : null;
            double taux = cat != null && cat.getTauxTva() != null ? cat.getTauxTva() : 0.0;
            totalHt += totalLigne;
            totalTva += totalLigne * taux;
            lines.add(lineFrom(a, totalLigne, a.getRemise() != null ? a.getRemise() : 0.0));
        }
        return CalculationResult.of(lines, totalHt, totalTva, totalHt + totalTva);
    }

    private List<InvoiceLine> buildBaseLines(List<InvoiceLineRequest> articles, boolean withRemise) {
        List<InvoiceLine> lines = new ArrayList<>();
        for (InvoiceLineRequest a : articles) {
            double qte = safe(a.getQte());
            double prix = safe(a.getPrixUnitaire());
            double totalLigne = qte * prix;
            double remise = withRemise ? clampPercent(a.getRemise()) : 0;
            lines.add(lineFrom(a, totalLigne, remise));
        }
        return lines;
    }

    private InvoiceLine lineFrom(InvoiceLineRequest a, double totalLigne, double remise) {
        InvoiceLine line = new InvoiceLine();
        line.setArticleId(emptyToNull(a.getArticleId()));
        line.setDesignation(a.getDesignation().trim());
        line.setQte(a.getQte());
        line.setPrixUnitaire(a.getPrixUnitaire());
        line.setRemise(remise);
        line.setTotalLigne(round2(totalLigne));
        line.setCategorieId(emptyToNull(a.getCategorieId()));
        return line;
    }

    private Map<String, Category> loadCategoryMap() {
        Map<String, Category> map = new HashMap<>();
        for (Category c : categoryRepository.findAll()) {
            map.put(c.getId(), c);
        }
        return map;
    }

    private static double safe(Double v) {
        return v == null ? 0.0 : v;
    }

    private static double clampPercent(Double v) {
        if (v == null) return 0;
        return Math.min(100, Math.max(0, v));
    }

    private static double round2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }

    private static String emptyToNull(String s) {
        if (s == null || s.isBlank()) return null;
        return s.trim();
    }
}
