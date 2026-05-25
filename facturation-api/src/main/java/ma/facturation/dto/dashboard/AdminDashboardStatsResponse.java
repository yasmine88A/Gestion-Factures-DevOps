package ma.facturation.dto.dashboard;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.dto.FactureResponse;

import java.util.List;

public class AdminDashboardStatsResponse {

    @JsonProperty("total_factures")
    private long totalFactures;

    @JsonProperty("total_clients")
    private long totalClients;

    @JsonProperty("total_encaisse")
    private double totalEncaisse;

    @JsonProperty("factures_en_attente")
    private long facturesEnAttente;

    @JsonProperty("factures_rejetees")
    private long facturesRejetees;

    @JsonProperty("montant_moyen")
    private double montantMoyen;

    @JsonProperty("recent_factures_en_attente")
    private List<FactureResponse> recentFacturesEnAttente;

    public long getTotalFactures() {
        return totalFactures;
    }

    public void setTotalFactures(long totalFactures) {
        this.totalFactures = totalFactures;
    }

    public long getTotalClients() {
        return totalClients;
    }

    public void setTotalClients(long totalClients) {
        this.totalClients = totalClients;
    }

    public double getTotalEncaisse() {
        return totalEncaisse;
    }

    public void setTotalEncaisse(double totalEncaisse) {
        this.totalEncaisse = totalEncaisse;
    }

    public long getFacturesEnAttente() {
        return facturesEnAttente;
    }

    public void setFacturesEnAttente(long facturesEnAttente) {
        this.facturesEnAttente = facturesEnAttente;
    }

    public long getFacturesRejetees() {
        return facturesRejetees;
    }

    public void setFacturesRejetees(long facturesRejetees) {
        this.facturesRejetees = facturesRejetees;
    }

    public double getMontantMoyen() {
        return montantMoyen;
    }

    public void setMontantMoyen(double montantMoyen) {
        this.montantMoyen = montantMoyen;
    }

    public List<FactureResponse> getRecentFacturesEnAttente() {
        return recentFacturesEnAttente;
    }

    public void setRecentFacturesEnAttente(List<FactureResponse> recentFacturesEnAttente) {
        this.recentFacturesEnAttente = recentFacturesEnAttente;
    }
}
