package ma.facturation.config;

import ma.facturation.model.Article;
import ma.facturation.model.Category;
import ma.facturation.model.Client;
import ma.facturation.model.Company;
import ma.facturation.model.Devise;
import ma.facturation.model.Invoice;
import ma.facturation.model.Settings;
import ma.facturation.model.User;
import ma.facturation.repository.ArticleRepository;
import ma.facturation.repository.CategoryRepository;
import ma.facturation.repository.ClientRepository;
import ma.facturation.repository.CompanyRepository;
import ma.facturation.repository.InvoiceRepository;
import ma.facturation.repository.SettingsRepository;
import ma.facturation.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.core.Ordered;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Component
@Order(Ordered.LOWEST_PRECEDENCE)
public class CompanyMigrationRunner implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(CompanyMigrationRunner.class);

    private final CompanyRepository companyRepository;
    private final SettingsRepository settingsRepository;
    private final MongoTemplate mongoTemplate;
    private final ClientRepository clientRepository;
    private final InvoiceRepository invoiceRepository;
    private final ArticleRepository articleRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public CompanyMigrationRunner(
            CompanyRepository companyRepository,
            SettingsRepository settingsRepository,
            MongoTemplate mongoTemplate,
            ClientRepository clientRepository,
            InvoiceRepository invoiceRepository,
            ArticleRepository articleRepository,
            CategoryRepository categoryRepository,
            UserRepository userRepository) {
        this.companyRepository = companyRepository;
        this.settingsRepository = settingsRepository;
        this.mongoTemplate = mongoTemplate;
        this.clientRepository = clientRepository;
        this.invoiceRepository = invoiceRepository;
        this.articleRepository = articleRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    @Override
    public void run(String... args) {
        String defaultCompanyId = ensureDefaultCompany();
        migrateSettings(defaultCompanyId);
        assignCompanyId("clients", defaultCompanyId);
        assignCompanyId("factures", defaultCompanyId);
        assignCompanyId("articles", defaultCompanyId);
        assignCompanyId("categories", defaultCompanyId);
        migrateUsers(defaultCompanyId);
        seedSecondCompanyIfNeeded(defaultCompanyId);
        log.info("Migration multi-société terminée (société par défaut : {}).", defaultCompanyId);
    }

    private String ensureDefaultCompany() {
        if (companyRepository.count() > 0) {
            return companyRepository.findAll().get(0).getId();
        }

        Company company = new Company();
        company.setRaisonSociale("Ma Société");
        company.setIce("ICE: 12345678900001");
        company.setAdresse("123 Avenue des Affaires, Casablanca");
        company.setDeviseDefaut(Devise.MAD);
        company.setCreatedAt(Instant.now());
        Company saved = companyRepository.save(company);
        log.info("Société par défaut créée : {}", saved.getId());
        return saved.getId();
    }

    private void migrateSettings(String defaultCompanyId) {
        Optional<Settings> legacy = settingsRepository.findById(Settings.DEFAULT_ID);
        if (legacy.isPresent() && !settingsRepository.existsById(defaultCompanyId)) {
            Settings old = legacy.get();
            Settings migrated = new Settings();
            migrated.setId(defaultCompanyId);
            migrated.setCompanyId(defaultCompanyId);
            migrated.setNomSociete(old.getNomSociete());
            migrated.setAdresse(old.getAdresse());
            migrated.setCpVille(old.getCpVille());
            migrated.setTel(old.getTel());
            migrated.setEmail(old.getEmail());
            migrated.setSite(old.getSite());
            migrated.setRc(old.getRc());
            migrated.setIce(old.getIce());
            migrated.setRib(old.getRib());
            migrated.setBanque(old.getBanque());
            migrated.setLogoUrl(old.getLogoUrl());
            migrated.setDelaiPaiementJours(old.getDelaiPaiementJours());
            migrated.setDeviseDefaut(old.effectiveDeviseDefaut());
            settingsRepository.save(migrated);
        } else if (!settingsRepository.existsById(defaultCompanyId)) {
            Settings settings = new Settings();
            settings.setId(defaultCompanyId);
            settings.setCompanyId(defaultCompanyId);
            settings.setNomSociete("Ma Société");
            settings.setDeviseDefaut(Devise.MAD);
            settings.setDelaiPaiementJours(30);
            settingsRepository.save(settings);
        }
    }

    private void assignCompanyId(String collection, String companyId) {
        Query query = new Query(Criteria.where("companyId").exists(false));
        Update update = new Update().set("companyId", companyId);
        mongoTemplate.updateMulti(query, update, collection);
    }

    private void migrateUsers(String defaultCompanyId) {
        for (User user : userRepository.findAll()) {
            boolean changed = false;
            if (user.getCompanyIds() == null || user.getCompanyIds().isEmpty()) {
                user.setCompanyIds(new ArrayList<>(List.of(defaultCompanyId)));
                changed = true;
            } else if (!user.getCompanyIds().contains(defaultCompanyId)) {
                user.getCompanyIds().add(defaultCompanyId);
                changed = true;
            }
            if (user.getActiveCompanyId() == null || user.getActiveCompanyId().isBlank()) {
                user.setActiveCompanyId(defaultCompanyId);
                changed = true;
            }
            if (changed) {
                userRepository.save(user);
            }
        }
    }

    private void seedSecondCompanyIfNeeded(String defaultCompanyId) {
        if (companyRepository.count() >= 2) {
            return;
        }

        Company euro = new Company();
        euro.setRaisonSociale("Euro Services SARL");
        euro.setIce("ICE: 98765432100002");
        euro.setAdresse("45 Rue de la Finance, Paris");
        euro.setDeviseDefaut(Devise.EUR);
        euro.setCreatedAt(Instant.now());
        Company savedEuro = companyRepository.save(euro);

        Settings settings = new Settings();
        settings.setId(savedEuro.getId());
        settings.setCompanyId(savedEuro.getId());
        settings.setNomSociete(savedEuro.getRaisonSociale());
        settings.setAdresse(savedEuro.getAdresse());
        settings.setDeviseDefaut(Devise.EUR);
        settings.setDelaiPaiementJours(30);
        settingsRepository.save(settings);

        Category services = new Category("Services", 0.1);
        services.setCompanyId(savedEuro.getId());
        categoryRepository.save(services);

        Category formation = new Category("Formation", 0.0);
        formation.setCompanyId(savedEuro.getId());
        categoryRepository.save(formation);

        Article audit = new Article("Audit conformité EU", 2500.0, services.getId());
        audit.setCompanyId(savedEuro.getId());
        articleRepository.save(audit);

        Article formationArticle = new Article("Formation compliance", 1800.0, formation.getId());
        formationArticle.setCompanyId(savedEuro.getId());
        articleRepository.save(formationArticle);

        Client client = new Client();
        client.setNom("Client Europe SA");
        client.setEmail("contact@client-europe.eu");
        client.setTel("+33 1 23 45 67 89");
        client.setAdresse("10 Avenue des Champs-Élysées, Paris");
        client.setCompanyId(savedEuro.getId());
        client.setCreatedBy("system-seed");
        client.setCreatedAt(Instant.now());
        clientRepository.save(client);

        for (User user : userRepository.findAll()) {
            List<String> ids = new ArrayList<>(user.getCompanyIds() != null ? user.getCompanyIds() : List.of());
            if (!ids.contains(savedEuro.getId())) {
                ids.add(savedEuro.getId());
                user.setCompanyIds(ids);
                userRepository.save(user);
            }
        }

        log.info("Société démo « Euro Services SARL » créée : {}", savedEuro.getId());
    }
}
