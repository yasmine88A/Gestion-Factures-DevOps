package ma.facturation.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "factures")
public class Invoice {

    @Id
    private String id;

    @Indexed(unique = true)
    private String numero;

    @Indexed
    private Instant dateCreation;

    @Indexed
    private String clientId;

    private List<InvoiceLine> articles = new ArrayList<>();

    private Integer methodeCalcul;

    private Double remiseGlobale;

    private Double totalHt;
    private Double tva;
    private Double totalTtc;

    @Indexed
    private InvoiceStatus statut;

    private Instant dateDepot;
    private Instant dateEncaissement;
    private String typeVirement;

    private String validatedByAdmin;
    private Instant dateValidation;
    private String motifRejet;

    @Indexed
    private String createdBy;

    @Indexed
    private String companyId;

    private String signatureData;
    private String qrPayload;

    private Instant signedAt;
    private String signedBy;
    private String signatureHash;

    private Instant emailSentAt;
    private String emailSentTo;
    private String emailSentBy;

    private Devise devise;
    private Double tauxChange;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNumero() {
        return numero;
    }

    public void setNumero(String numero) {
        this.numero = numero;
    }

    public Instant getDateCreation() {
        return dateCreation;
    }

    public void setDateCreation(Instant dateCreation) {
        this.dateCreation = dateCreation;
    }

    public String getClientId() {
        return clientId;
    }

    public void setClientId(String clientId) {
        this.clientId = clientId;
    }

    public List<InvoiceLine> getArticles() {
        return articles;
    }

    public void setArticles(List<InvoiceLine> articles) {
        this.articles = articles;
    }

    public Integer getMethodeCalcul() {
        return methodeCalcul;
    }

    public void setMethodeCalcul(Integer methodeCalcul) {
        this.methodeCalcul = methodeCalcul;
    }

    public Double getRemiseGlobale() {
        return remiseGlobale;
    }

    public void setRemiseGlobale(Double remiseGlobale) {
        this.remiseGlobale = remiseGlobale;
    }

    public Double getTotalHt() {
        return totalHt;
    }

    public void setTotalHt(Double totalHt) {
        this.totalHt = totalHt;
    }

    public Double getTva() {
        return tva;
    }

    public void setTva(Double tva) {
        this.tva = tva;
    }

    public Double getTotalTtc() {
        return totalTtc;
    }

    public void setTotalTtc(Double totalTtc) {
        this.totalTtc = totalTtc;
    }

    public InvoiceStatus getStatut() {
        return statut;
    }

    public void setStatut(InvoiceStatus statut) {
        this.statut = statut;
    }

    public Instant getDateDepot() {
        return dateDepot;
    }

    public void setDateDepot(Instant dateDepot) {
        this.dateDepot = dateDepot;
    }

    public Instant getDateEncaissement() {
        return dateEncaissement;
    }

    public void setDateEncaissement(Instant dateEncaissement) {
        this.dateEncaissement = dateEncaissement;
    }

    public String getTypeVirement() {
        return typeVirement;
    }

    public void setTypeVirement(String typeVirement) {
        this.typeVirement = typeVirement;
    }

    public String getValidatedByAdmin() {
        return validatedByAdmin;
    }

    public void setValidatedByAdmin(String validatedByAdmin) {
        this.validatedByAdmin = validatedByAdmin;
    }

    public Instant getDateValidation() {
        return dateValidation;
    }

    public void setDateValidation(Instant dateValidation) {
        this.dateValidation = dateValidation;
    }

    public String getMotifRejet() {
        return motifRejet;
    }

    public void setMotifRejet(String motifRejet) {
        this.motifRejet = motifRejet;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public String getCompanyId() {
        return companyId;
    }

    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }

    public String getSignatureData() {
        return signatureData;
    }

    public void setSignatureData(String signatureData) {
        this.signatureData = signatureData;
    }

    public Instant getSignedAt() {
        return signedAt;
    }

    public void setSignedAt(Instant signedAt) {
        this.signedAt = signedAt;
    }

    public String getSignedBy() {
        return signedBy;
    }

    public void setSignedBy(String signedBy) {
        this.signedBy = signedBy;
    }

    public String getSignatureHash() {
        return signatureHash;
    }

    public void setSignatureHash(String signatureHash) {
        this.signatureHash = signatureHash;
    }

    public String getQrPayload() {
        return qrPayload;
    }

    public void setQrPayload(String qrPayload) {
        this.qrPayload = qrPayload;
    }

    public Instant getEmailSentAt() {
        return emailSentAt;
    }

    public void setEmailSentAt(Instant emailSentAt) {
        this.emailSentAt = emailSentAt;
    }

    public String getEmailSentTo() {
        return emailSentTo;
    }

    public void setEmailSentTo(String emailSentTo) {
        this.emailSentTo = emailSentTo;
    }

    public String getEmailSentBy() {
        return emailSentBy;
    }

    public void setEmailSentBy(String emailSentBy) {
        this.emailSentBy = emailSentBy;
    }

    public Devise getDevise() {
        return devise;
    }

    public void setDevise(Devise devise) {
        this.devise = devise;
    }

    public Double getTauxChange() {
        return tauxChange;
    }

    public void setTauxChange(Double tauxChange) {
        this.tauxChange = tauxChange;
    }

    public Devise effectiveDevise() {
        return Devise.orDefault(devise);
    }
}
