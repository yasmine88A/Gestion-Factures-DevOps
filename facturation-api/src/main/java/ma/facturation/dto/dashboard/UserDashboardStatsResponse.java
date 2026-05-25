package ma.facturation.dto.dashboard;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.dto.FactureResponse;

import java.util.List;

public class UserDashboardStatsResponse {

    @JsonProperty("total_factures")
    private long totalFactures;

    @JsonProperty("factures_en_attente")
    private long facturesEnAttente;

    @JsonProperty("factures_payees")
    private long facturesPayees;

    @JsonProperty("factures_rejetees")
    private long facturesRejetees;

    @JsonProperty("total_emis")
    private double totalEmis;

    @JsonProperty("recent_factures")
    private List<FactureResponse> recentFactures;

    public long getTotalFactures() {
        return totalFactures;
    }

    public void setTotalFactures(long totalFactures) {
        this.totalFactures = totalFactures;
    }

    public long getFacturesEnAttente() {
        return facturesEnAttente;
    }

    public void setFacturesEnAttente(long facturesEnAttente) {
        this.facturesEnAttente = facturesEnAttente;
    }

    public long getFacturesPayees() {
        return facturesPayees;
    }

    public void setFacturesPayees(long facturesPayees) {
        this.facturesPayees = facturesPayees;
    }

    public long getFacturesRejetees() {
        return facturesRejetees;
    }

    public void setFacturesRejetees(long facturesRejetees) {
        this.facturesRejetees = facturesRejetees;
    }

    public double getTotalEmis() {
        return totalEmis;
    }

    public void setTotalEmis(double totalEmis) {
        this.totalEmis = totalEmis;
    }

    public List<FactureResponse> getRecentFactures() {
        return recentFactures;
    }

    public void setRecentFactures(List<FactureResponse> recentFactures) {
        this.recentFactures = recentFactures;
    }
}
