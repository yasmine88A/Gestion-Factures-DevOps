package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.InvoiceStatus;

public class PaymentRequest {

    @JsonProperty("date_depot")
    private Long dateDepot;

    @JsonProperty("type_virement")
    private String typeVirement;

    private InvoiceStatus statut;

    @JsonProperty("date_encaissement")
    private Long dateEncaissement;

    public Long getDateDepot() {
        return dateDepot;
    }

    public void setDateDepot(Long dateDepot) {
        this.dateDepot = dateDepot;
    }

    public String getTypeVirement() {
        return typeVirement;
    }

    public void setTypeVirement(String typeVirement) {
        this.typeVirement = typeVirement;
    }

    public InvoiceStatus getStatut() {
        return statut;
    }

    public void setStatut(InvoiceStatus statut) {
        this.statut = statut;
    }

    public Long getDateEncaissement() {
        return dateEncaissement;
    }

    public void setDateEncaissement(Long dateEncaissement) {
        this.dateEncaissement = dateEncaissement;
    }
}
