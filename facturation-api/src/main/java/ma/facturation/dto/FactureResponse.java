package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import ma.facturation.model.Devise;
import ma.facturation.model.Invoice;
import ma.facturation.model.InvoiceLine;
import ma.facturation.model.InvoiceStatus;

import java.time.Instant;
import java.util.List;

public class FactureResponse {

    private String id;
    private String numero;

    @JsonProperty("date_creation")
    private Long dateCreation;

    @JsonProperty("client_id")
    private String clientId;

    private List<InvoiceLineResponse> articles;

    @JsonProperty("methode_calcul")
    private Integer methodeCalcul;

    @JsonProperty("remise_globale")
    private Double remiseGlobale;

    @JsonProperty("total_ht")
    private Double totalHt;

    private Double tva;

    @JsonProperty("total_ttc")
    private Double totalTtc;

    private InvoiceStatus statut;

    @JsonProperty("date_depot")
    private Long dateDepot;

    @JsonProperty("date_encaissement")
    private Long dateEncaissement;

    @JsonProperty("type_virement")
    private String typeVirement;

    @JsonProperty("validated_by_admin")
    private String validatedByAdmin;

    @JsonProperty("motif_rejet")
    private String motifRejet;

    @JsonProperty("created_by")
    private String createdBy;

    @JsonProperty("signature_data")
    private String signatureData;

    @JsonProperty("signed_at")
    private Long signedAt;

    @JsonProperty("signed_by")
    private String signedBy;

    @JsonProperty("signed_by_name")
    private String signedByName;

    @JsonProperty("signature_hash")
    private String signatureHash;

    @JsonProperty("qr_payload")
    private String qrPayload;

    @JsonProperty("email_sent_at")
    private Long emailSentAt;

    @JsonProperty("email_sent_to")
    private String emailSentTo;

    @JsonProperty("email_sent_by")
    private String emailSentBy;

    private Devise devise;

    @JsonProperty("taux_change")
    private Double tauxChange;

    public static FactureResponse from(Invoice invoice) {
        FactureResponse dto = new FactureResponse();
        dto.id = invoice.getId();
        dto.numero = invoice.getNumero();
        dto.dateCreation = toMillis(invoice.getDateCreation());
        dto.clientId = invoice.getClientId();
        dto.articles = invoice.getArticles() == null
                ? List.of()
                : invoice.getArticles().stream().map(InvoiceLineResponse::from).toList();
        dto.methodeCalcul = invoice.getMethodeCalcul();
        dto.remiseGlobale = invoice.getRemiseGlobale();
        dto.totalHt = invoice.getTotalHt();
        dto.tva = invoice.getTva();
        dto.totalTtc = invoice.getTotalTtc();
        dto.statut = invoice.getStatut();
        dto.dateDepot = toMillis(invoice.getDateDepot());
        dto.dateEncaissement = toMillis(invoice.getDateEncaissement());
        dto.typeVirement = invoice.getTypeVirement();
        dto.validatedByAdmin = invoice.getValidatedByAdmin();
        dto.motifRejet = invoice.getMotifRejet();
        dto.createdBy = invoice.getCreatedBy();
        dto.signatureData = invoice.getSignatureData();
        dto.signedAt = toMillis(invoice.getSignedAt());
        dto.signedBy = invoice.getSignedBy();
        dto.signatureHash = invoice.getSignatureHash();
        dto.qrPayload = invoice.getQrPayload();
        dto.emailSentAt = toMillis(invoice.getEmailSentAt());
        dto.emailSentTo = invoice.getEmailSentTo();
        dto.emailSentBy = invoice.getEmailSentBy();
        dto.devise = invoice.effectiveDevise();
        dto.tauxChange = invoice.getTauxChange();
        return dto;
    }

    private static Long toMillis(Instant instant) {
        return instant == null ? null : instant.toEpochMilli();
    }

    public String getId() {
        return id;
    }

    public String getNumero() {
        return numero;
    }

    public Long getDateCreation() {
        return dateCreation;
    }

    public String getClientId() {
        return clientId;
    }

    public List<InvoiceLineResponse> getArticles() {
        return articles;
    }

    public Integer getMethodeCalcul() {
        return methodeCalcul;
    }

    public Double getRemiseGlobale() {
        return remiseGlobale;
    }

    public Double getTotalHt() {
        return totalHt;
    }

    public Double getTva() {
        return tva;
    }

    public Double getTotalTtc() {
        return totalTtc;
    }

    public InvoiceStatus getStatut() {
        return statut;
    }

    public Long getDateDepot() {
        return dateDepot;
    }

    public Long getDateEncaissement() {
        return dateEncaissement;
    }

    public String getTypeVirement() {
        return typeVirement;
    }

    public String getValidatedByAdmin() {
        return validatedByAdmin;
    }

    public String getMotifRejet() {
        return motifRejet;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public String getSignatureData() {
        return signatureData;
    }

    public Long getSignedAt() {
        return signedAt;
    }

    public String getSignedBy() {
        return signedBy;
    }

    public String getSignedByName() {
        return signedByName;
    }

    public void setSignedByName(String signedByName) {
        this.signedByName = signedByName;
    }

    public String getSignatureHash() {
        return signatureHash;
    }

    public String getQrPayload() {
        return qrPayload;
    }

    public Long getEmailSentAt() {
        return emailSentAt;
    }

    public String getEmailSentTo() {
        return emailSentTo;
    }

    public String getEmailSentBy() {
        return emailSentBy;
    }

    public Devise getDevise() {
        return devise;
    }

    public Double getTauxChange() {
        return tauxChange;
    }
}
