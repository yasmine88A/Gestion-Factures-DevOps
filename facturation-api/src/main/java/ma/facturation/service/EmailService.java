package ma.facturation.service;

import jakarta.mail.internet.MimeMessage;
import ma.facturation.model.Client;
import ma.facturation.model.Invoice;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${app.mail.enabled:false}")
    private boolean mailEnabled;

    @Value("${app.mail.from:}")
    private String mailFrom;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public boolean isMailEnabled() {
        return mailEnabled;
    }

    public void sendInvoiceWithPdf(Invoice invoice, Client client, byte[] pdfBytes) throws Exception {
        if (!mailEnabled) {
            log.info("Email désactivé (app.mail.enabled=false) — facture {} sans envoi mail.", invoice.getNumero());
            return;
        }
        if (client == null || client.getEmail() == null || client.getEmail().isBlank()) {
            throw new IllegalArgumentException("Le client n'a pas d'adresse email");
        }

        String from = mailFrom != null && !mailFrom.isBlank() ? mailFrom : "noreply@facturation.local";
        String to = client.getEmail().trim();
        String subject = "Facture " + invoice.getNumero() + " — " + formatAmount(invoice.getTotalTtc()) + " MAD";
        String filename = sanitizeFilename(invoice.getNumero()) + ".pdf";

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
        helper.setFrom(from);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(buildHtmlBody(invoice), true);
        helper.addAttachment(filename, new ByteArrayResource(pdfBytes), "application/pdf");
        mailSender.send(message);
    }

    private String buildHtmlBody(Invoice invoice) {
        double ttc = invoice.getTotalTtc() != null ? invoice.getTotalTtc() : 0.0;
        return """
                <html><body style="font-family: Arial, sans-serif; color: #1A1F36;">
                <p>Bonjour,</p>
                <p>Votre facture <strong>%s</strong> est disponible en pièce jointe (PDF).</p>
                <p>Montant TTC : <strong>%.2f MAD</strong></p>
                <p>Merci pour votre confiance.</p>
                </body></html>
                """.formatted(invoice.getNumero(), ttc);
    }

    private static String formatAmount(Double value) {
        return value != null ? String.format("%.2f", value) : "0.00";
    }

    private static String sanitizeFilename(String numero) {
        if (numero == null || numero.isBlank()) {
            return "facture";
        }
        return numero.replaceAll("[^a-zA-Z0-9._-]", "_");
    }
}
