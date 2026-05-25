package ma.facturation.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import ma.facturation.model.Role;
import ma.facturation.model.User;
import ma.facturation.repository.CompanyRepository;
import ma.facturation.service.UserService;
import org.springframework.http.HttpMethod;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class CompanyContextFilter extends OncePerRequestFilter {

    public static final String HEADER = "X-Company-Id";

    private static final List<String> EXEMPT_PATHS = List.of(
            "/api/health",
            "/api/v1/health",
            "/api/v1/users/me",
            "/api/v1/companies"
    );

    private final CompanyRepository companyRepository;
    private final UserService userService;

    public CompanyContextFilter(CompanyRepository companyRepository, UserService userService) {
        this.companyRepository = companyRepository;
        this.userService = userService;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getRequestURI();
        if (path.equals("/api/v1/users") && HttpMethod.POST.matches(request.getMethod())) {
            return true;
        }
        return EXEMPT_PATHS.stream().anyMatch(path::startsWith);
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            filterChain.doFilter(request, response);
            return;
        }

        String companyId = request.getHeader(HEADER);
        if (companyId == null || companyId.isBlank()) {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Header X-Company-Id requis");
            return;
        }

        if (!companyRepository.existsById(companyId)) {
            response.sendError(HttpServletResponse.SC_NOT_FOUND, "Société introuvable");
            return;
        }

        AuthenticatedUser authUser = (AuthenticatedUser) auth.getPrincipal();
        User user = userService.getByIdOrThrow(authUser.getUid());
        boolean isAdmin = user.getRole() == Role.ADMIN;
        if (!isAdmin && (user.getCompanyIds() == null || !user.getCompanyIds().contains(companyId))) {
            response.sendError(HttpServletResponse.SC_FORBIDDEN, "Accès refusé à cette société");
            return;
        }

        CompanyContext.set(companyId);
        try {
            filterChain.doFilter(request, response);
        } finally {
            CompanyContext.clear();
        }
    }
}
