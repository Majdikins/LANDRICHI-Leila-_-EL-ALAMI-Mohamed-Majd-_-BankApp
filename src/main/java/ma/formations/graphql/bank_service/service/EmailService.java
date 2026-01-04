package ma.formations.graphql.bank_service.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    
    @Autowired(required = false)
    private JavaMailSender mailSender;
    
    public void sendClientCredentials(String email, String username, String password) {
        if (mailSender == null) {
            // If email is not configured, just log (for development)
            System.out.println("========================================");
            System.out.println("EMAIL NON CONFIGURÉ - Identifiants client:");
            System.out.println("========================================");
            System.out.println("Email: " + email);
            System.out.println("Username: " + username);
            System.out.println("Password: " + password);
            System.out.println("========================================");
            return;
        }
        
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(email);
            message.setSubject("Bienvenue à Majd & Leila Bank - Vos identifiants");
            message.setText("Bonjour,\n\n" +
                    "Votre compte a été créé avec succès chez Majd & Leila Bank.\n\n" +
                    "Vos identifiants de connexion :\n" +
                    "Login : " + username + "\n" +
                    "Mot de passe : " + password + "\n\n" +
                    "Veuillez changer votre mot de passe lors de votre première connexion.\n\n" +
                    "Vous pouvez vous connecter à l'adresse suivante :\n" +
                    "http://localhost:8080/login\n\n" +
                    "Cordialement,\n" +
                    "L'équipe Majd & Leila Bank");
            
            mailSender.send(message);
            System.out.println("✅ Email envoyé avec succès à: " + email);
        } catch (MailException e) {
            // En cas d'erreur SMTP, afficher les identifiants dans la console
            System.err.println("========================================");
            System.err.println("ERREUR LORS DE L'ENVOI DE L'EMAIL");
            System.err.println("========================================");
            System.err.println("Erreur: " + e.getMessage());
            System.err.println("\nIdentifiants du client (à communiquer manuellement):");
            System.err.println("Email: " + email);
            System.err.println("Username: " + username);
            System.err.println("Password: " + password);
            System.err.println("========================================");
            
            // Ne pas faire échouer la création du client si l'email échoue
            // L'agent pourra communiquer les identifiants manuellement
        }
    }
}

