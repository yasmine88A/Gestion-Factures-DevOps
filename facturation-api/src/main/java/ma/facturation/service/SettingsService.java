package ma.facturation.service;

import ma.facturation.dto.SettingsRequest;
import ma.facturation.model.Devise;
import ma.facturation.model.Settings;
import ma.facturation.repository.SettingsRepository;
import ma.facturation.security.CompanyContext;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class SettingsService {

    private final SettingsRepository settingsRepository;

    public SettingsService(SettingsRepository settingsRepository) {
        this.settingsRepository = settingsRepository;
    }

    public Settings getSettings() {
        String companyId = CompanyContext.getRequiredCompanyId();
        return settingsRepository.findById(companyId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Paramètres non configurés pour cette société"));
    }

    public Settings update(SettingsRequest request) {
        Settings settings = getSettings();
        if (request.getNomSociete() != null) settings.setNomSociete(request.getNomSociete());
        if (request.getAdresse() != null) settings.setAdresse(request.getAdresse());
        if (request.getCpVille() != null) settings.setCpVille(request.getCpVille());
        if (request.getTel() != null) settings.setTel(request.getTel());
        if (request.getEmail() != null) settings.setEmail(request.getEmail());
        if (request.getSite() != null) settings.setSite(request.getSite());
        if (request.getRc() != null) settings.setRc(request.getRc());
        if (request.getIce() != null) settings.setIce(request.getIce());
        if (request.getRib() != null) settings.setRib(request.getRib());
        if (request.getBanque() != null) settings.setBanque(request.getBanque());
        if (request.getLogoUrl() != null) settings.setLogoUrl(request.getLogoUrl());
        if (request.getDelaiPaiementJours() != null) settings.setDelaiPaiementJours(request.getDelaiPaiementJours());
        if (request.getDeviseDefaut() != null) {
            if (!Devise.isValid(request.getDeviseDefaut())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Devise non supportée. Valeurs autorisées : MAD, EUR, USD");
            }
            settings.setDeviseDefaut(Devise.fromString(request.getDeviseDefaut()));
        }
        return settingsRepository.save(settings);
    }
}
