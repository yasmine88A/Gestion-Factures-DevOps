package ma.facturation.controller;

import ma.facturation.dto.dashboard.AdminDashboardStatsResponse;
import ma.facturation.dto.dashboard.ChartPointDto;
import ma.facturation.dto.dashboard.UserDashboardStatsResponse;
import ma.facturation.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/user/stats")
    public ResponseEntity<UserDashboardStatsResponse> userStats() {
        return ResponseEntity.ok(dashboardService.userStats());
    }

    @GetMapping("/admin/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AdminDashboardStatsResponse> adminStats() {
        return ResponseEntity.ok(dashboardService.adminStats());
    }

    @GetMapping("/admin/charts/monthly-revenue")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ChartPointDto>> monthlyRevenue() {
        return ResponseEntity.ok(dashboardService.monthlyRevenue());
    }

    @GetMapping("/admin/charts/invoices-by-status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ChartPointDto>> invoicesByStatus() {
        return ResponseEntity.ok(dashboardService.invoicesByStatus());
    }

    @GetMapping("/admin/charts/invoices-trend")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ChartPointDto>> invoicesTrend() {
        return ResponseEntity.ok(dashboardService.invoicesTrend());
    }
}
