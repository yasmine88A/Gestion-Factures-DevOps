package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.InvoiceLine;

import java.util.List;

public class CalculationResult {

    private List<InvoiceLineResponse> articles;

    @JsonProperty("total_ht")
    private double totalHt;

    private double tva;

    @JsonProperty("total_ttc")
    private double totalTtc;

    @JsonProperty("remise_montant")
    private Double remiseMontant;

    public static CalculationResult of(List<InvoiceLine> lines, double totalHt, double tva, double totalTtc) {
        CalculationResult r = new CalculationResult();
        r.articles = lines.stream().map(InvoiceLineResponse::from).toList();
        r.totalHt = round2(totalHt);
        r.tva = round2(tva);
        r.totalTtc = round2(totalTtc);
        return r;
    }

    public static CalculationResult of(
            List<InvoiceLine> lines,
            double totalHt,
            double tva,
            double totalTtc,
            Double remiseMontant) {
        CalculationResult r = of(lines, totalHt, tva, totalTtc);
        r.remiseMontant = remiseMontant == null ? null : round2(remiseMontant);
        return r;
    }

    private static double round2(double v) {
        return Math.round(v * 100.0) / 100.0;
    }

    public List<InvoiceLineResponse> getArticles() {
        return articles;
    }

    public double getTotalHt() {
        return totalHt;
    }

    public double getTva() {
        return tva;
    }

    public double getTotalTtc() {
        return totalTtc;
    }

    public Double getRemiseMontant() {
        return remiseMontant;
    }
}
