package ma.facturation.controller;

import jakarta.validation.Valid;
import ma.facturation.dto.ArchiveResponse;
import ma.facturation.dto.CalculationResult;
import ma.facturation.dto.FactureRequest;
import ma.facturation.dto.FactureResponse;
import ma.facturation.dto.PaymentRequest;
import ma.facturation.dto.RejectRequest;
import ma.facturation.dto.SignatureRequest;
import ma.facturation.model.InvoiceStatus;
import ma.facturation.service.InvoiceArchiveService;
import ma.facturation.service.InvoiceExportService;
import ma.facturation.service.InvoiceService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/factures")
public class FactureController {

    private final InvoiceService invoiceService;
    private final InvoiceExportService invoiceExportService;
    private final InvoiceArchiveService invoiceArchiveService;

    public FactureController(
            InvoiceService invoiceService,
            InvoiceExportService invoiceExportService,
            InvoiceArchiveService invoiceArchiveService) {
        this.invoiceService = invoiceService;
        this.invoiceExportService = invoiceExportService;
        this.invoiceArchiveService = invoiceArchiveService;
    }

    @GetMapping
    public ResponseEntity<List<FactureResponse>> list() {
        return ResponseEntity.ok(invoiceService.listForCurrentUser());
    }

    @GetMapping("/next-numero")
    public ResponseEntity<Map<String, String>> nextNumero() {
        return ResponseEntity.ok(invoiceService.nextNumero());
    }

    @GetMapping("/export")
    public ResponseEntity<byte[]> export(
            @RequestParam(required = false) Long from,
            @RequestParam(required = false) Long to,
            @RequestParam(required = false) InvoiceStatus statut) {
        byte[] data = invoiceExportService.exportExcel(from, to, statut);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"factures.xlsx\"")
                .contentType(MediaType.parseMediaType(
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                .body(data);
    }

    @GetMapping("/archive/{year}")
    public ResponseEntity<ArchiveResponse> archive(@PathVariable int year) {
        return ResponseEntity.ok(invoiceArchiveService.getArchive(year));
    }

    @GetMapping("/archive/{year}/export")
    public ResponseEntity<byte[]> archiveExport(@PathVariable int year) {
        byte[] data = invoiceArchiveService.exportArchive(year);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"factures-" + year + ".xlsx\"")
                .contentType(MediaType.parseMediaType(
                        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                .body(data);
    }

    @PostMapping("/preview")
    public ResponseEntity<CalculationResult> preview(@Valid @RequestBody FactureRequest request) {
        return ResponseEntity.ok(invoiceService.preview(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FactureResponse> getById(@PathVariable String id) {
        return ResponseEntity.ok(invoiceService.getById(id));
    }

    @PostMapping
    public ResponseEntity<FactureResponse> create(@Valid @RequestBody FactureRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(invoiceService.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FactureResponse> update(
            @PathVariable String id,
            @Valid @RequestBody FactureRequest request) {
        return ResponseEntity.ok(invoiceService.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        invoiceService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/send-email")
    public ResponseEntity<FactureResponse> sendEmail(@PathVariable String id) {
        return ResponseEntity.ok(invoiceService.sendByEmail(id));
    }

    @PatchMapping("/{id}/validate")
    public ResponseEntity<FactureResponse> validate(@PathVariable String id) {
        return ResponseEntity.ok(invoiceService.validate(id));
    }

    @PatchMapping("/{id}/reject")
    public ResponseEntity<FactureResponse> reject(
            @PathVariable String id,
            @RequestBody(required = false) RejectRequest request) {
        String motif = request != null ? request.getMotif() : null;
        return ResponseEntity.ok(invoiceService.reject(id, motif));
    }

    @PatchMapping("/{id}/payment")
    public ResponseEntity<FactureResponse> payment(
            @PathVariable String id,
            @RequestBody PaymentRequest request) {
        return ResponseEntity.ok(invoiceService.updatePayment(id, request));
    }

    @PatchMapping("/{id}/signature")
    public ResponseEntity<FactureResponse> signature(
            @PathVariable String id,
            @Valid @RequestBody SignatureRequest request) {
        return ResponseEntity.ok(invoiceService.saveSignature(id, request.getSignatureData()));
    }
}
