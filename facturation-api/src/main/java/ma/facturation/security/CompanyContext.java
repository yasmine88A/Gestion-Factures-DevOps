package ma.facturation.security;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public final class CompanyContext {

    private static final ThreadLocal<String> CURRENT = new ThreadLocal<>();

    private CompanyContext() {
    }

    public static void set(String companyId) {
        CURRENT.set(companyId);
    }

    public static String getCompanyId() {
        return CURRENT.get();
    }

    public static String getRequiredCompanyId() {
        String id = CURRENT.get();
        if (id == null || id.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Contexte société manquant (X-Company-Id)");
        }
        return id;
    }

    public static void clear() {
        CURRENT.remove();
    }
}
