package ma.facturation.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;

public class SignatureRequest {

    @NotBlank(message = "La signature est requise")
    @JsonProperty("signatureData")
    private String signatureData;

    public String getSignatureData() {
        return signatureData;
    }

    public void setSignatureData(String signatureData) {
        this.signatureData = signatureData;
    }
}
