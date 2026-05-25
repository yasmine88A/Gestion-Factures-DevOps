package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public class ArchiveResponse {

    private int year;
    private long count;

    @JsonProperty("total_ttc")
    private double totalTtc;

    @JsonProperty("total_ttc_payees")
    private double totalTtcPayees;

    @JsonProperty("count_payees")
    private long countPayees;

    private List<FactureResponse> factures;

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public long getCount() {
        return count;
    }

    public void setCount(long count) {
        this.count = count;
    }

    public double getTotalTtc() {
        return totalTtc;
    }

    public void setTotalTtc(double totalTtc) {
        this.totalTtc = totalTtc;
    }

    public double getTotalTtcPayees() {
        return totalTtcPayees;
    }

    public void setTotalTtcPayees(double totalTtcPayees) {
        this.totalTtcPayees = totalTtcPayees;
    }

    public long getCountPayees() {
        return countPayees;
    }

    public void setCountPayees(long countPayees) {
        this.countPayees = countPayees;
    }

    public List<FactureResponse> getFactures() {
        return factures;
    }

    public void setFactures(List<FactureResponse> factures) {
        this.factures = factures;
    }
}
