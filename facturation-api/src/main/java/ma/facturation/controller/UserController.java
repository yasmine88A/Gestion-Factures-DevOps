package ma.facturation.controller;

import jakarta.validation.Valid;
import ma.facturation.dto.ActiveCompanyRequest;
import ma.facturation.dto.CreateUserRequest;
import ma.facturation.dto.UserResponse;
import ma.facturation.model.User;
import ma.facturation.repository.UserRepository;
import ma.facturation.security.SecurityUtils;
import ma.facturation.service.CompanyService;
import ma.facturation.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/users")
public class UserController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final CompanyService companyService;

    public UserController(
            UserService userService,
            UserRepository userRepository,
            CompanyService companyService) {
        this.userService = userService;
        this.userRepository = userRepository;
        this.companyService = companyService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> me() {
        User user = userService.getByIdOrThrow(SecurityUtils.getCurrentUid());
        return ResponseEntity.ok(UserResponse.from(user));
    }

    /** Après inscription Firebase : enregistre ou met à jour le nom affiché. */
    @PostMapping
    public ResponseEntity<UserResponse> syncProfile(@Valid @RequestBody CreateUserRequest request) {
        User user = userService.getByIdOrThrow(SecurityUtils.getCurrentUid());
        user.setNom(request.getNom().trim());
        return ResponseEntity.ok(UserResponse.from(userRepository.save(user)));
    }

    @PatchMapping("/me/active-company")
    public ResponseEntity<UserResponse> setActiveCompany(@Valid @RequestBody ActiveCompanyRequest request) {
        User user = companyService.setActiveCompany(request.getCompanyId());
        return ResponseEntity.ok(UserResponse.from(user));
    }
}
