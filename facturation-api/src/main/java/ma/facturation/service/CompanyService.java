package ma.facturation.service;

import ma.facturation.dto.CompanyRequest;
import ma.facturation.dto.CompanyResponse;
import ma.facturation.model.Company;
import ma.facturation.model.Devise;
import ma.facturation.model.Role;
import ma.facturation.model.Settings;
import ma.facturation.model.User;
import ma.facturation.repository.CompanyRepository;
import ma.facturation.repository.SettingsRepository;
import ma.facturation.repository.UserRepository;
import ma.facturation.security.SecurityUtils;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Service
public class CompanyService {

    private final CompanyRepository companyRepository;
    private final SettingsRepository settingsRepository;
    private final UserRepository userRepository;

    public CompanyService(
            CompanyRepository companyRepository,
            SettingsRepository settingsRepository,
            UserRepository userRepository) {
        this.companyRepository = companyRepository;
        this.settingsRepository = settingsRepository;
        this.userRepository = userRepository;
    }

    public List<CompanyResponse> listAccessible() {
        User user = userServiceUser();
        if (user.getRole() == Role.ADMIN) {
            return companyRepository.findAll().stream().map(CompanyResponse::from).toList();
        }
        List<String> ids = user.getCompanyIds() != null ? user.getCompanyIds() : List.of();
        if (ids.isEmpty()) {
            return List.of();
        }
        return companyRepository.findAllById(ids).stream().map(CompanyResponse::from).toList();
    }

    public CompanyResponse getById(String id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Société introuvable"));
        ensureAccess(company.getId());
        return CompanyResponse.from(company);
    }

    public CompanyResponse create(CompanyRequest request) {
        ensureAdmin();
        Company company = new Company();
        applyRequest(company, request);
        company.setCreatedAt(Instant.now());
        Company saved = companyRepository.save(company);

        Settings settings = new Settings();
        settings.setId(saved.getId());
        settings.setCompanyId(saved.getId());
        settings.setNomSociete(saved.getRaisonSociale());
        settings.setAdresse(saved.getAdresse());
        settings.setDeviseDefaut(saved.effectiveDeviseDefaut());
        settings.setDelaiPaiementJours(30);
        settingsRepository.save(settings);

        User current = userServiceUser();
        List<String> ids = new ArrayList<>(current.getCompanyIds() != null ? current.getCompanyIds() : List.of());
        if (!ids.contains(saved.getId())) {
            ids.add(saved.getId());
            current.setCompanyIds(ids);
            if (current.getActiveCompanyId() == null) {
                current.setActiveCompanyId(saved.getId());
            }
            userRepository.save(current);
        }

        return CompanyResponse.from(saved);
    }

    public CompanyResponse update(String id, CompanyRequest request) {
        ensureAdmin();
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Société introuvable"));
        applyRequest(company, request);
        Company saved = companyRepository.save(company);
        syncSettingsFromCompany(saved);
        return CompanyResponse.from(saved);
    }

    private void syncSettingsFromCompany(Company company) {
        settingsRepository.findById(company.getId()).ifPresent(settings -> {
            settings.setNomSociete(company.getRaisonSociale());
            settings.setAdresse(company.getAdresse());
            settings.setDeviseDefaut(company.effectiveDeviseDefaut());
            settingsRepository.save(settings);
        });
    }

    public void delete(String id) {
        ensureAdmin();
        if (!companyRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Société introuvable");
        }
        if (companyRepository.count() <= 1) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Impossible de supprimer la dernière société");
        }
        companyRepository.deleteById(id);
        settingsRepository.deleteById(id);
    }

    public User setActiveCompany(String companyId) {
        User user = userServiceUser();
        if (!companyRepository.existsById(companyId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Société introuvable");
        }
        if (user.getRole() != Role.ADMIN
                && (user.getCompanyIds() == null || !user.getCompanyIds().contains(companyId))) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Accès refusé à cette société");
        }
        user.setActiveCompanyId(companyId);
        return userRepository.save(user);
    }

    private void applyRequest(Company company, CompanyRequest request) {
        if (request.getRaisonSociale() == null || request.getRaisonSociale().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "raison_sociale requise");
        }
        company.setRaisonSociale(request.getRaisonSociale().trim());
        company.setIce(request.getIce() != null ? request.getIce().trim() : null);
        company.setAdresse(request.getAdresse() != null ? request.getAdresse().trim() : null);
        company.setLogoUrl(request.getLogoUrl());
        if (request.getDeviseDefaut() != null && !request.getDeviseDefaut().isBlank()) {
            if (!Devise.isValid(request.getDeviseDefaut())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Devise non supportée");
            }
            company.setDeviseDefaut(Devise.fromString(request.getDeviseDefaut()));
        } else if (company.getDeviseDefaut() == null) {
            company.setDeviseDefaut(Devise.MAD);
        }
    }

    private void ensureAccess(String companyId) {
        User user = userServiceUser();
        if (user.getRole() == Role.ADMIN) {
            return;
        }
        if (user.getCompanyIds() == null || !user.getCompanyIds().contains(companyId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Accès refusé à cette société");
        }
    }

    private User userServiceUser() {
        return userRepository.findById(SecurityUtils.getCurrentUid())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Utilisateur introuvable"));
    }

    private void ensureAdmin() {
        if (SecurityUtils.getCurrentUser().getRole() != Role.ADMIN) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Réservé aux administrateurs");
        }
    }
}
