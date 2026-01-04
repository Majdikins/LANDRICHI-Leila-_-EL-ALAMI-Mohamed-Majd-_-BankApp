package ma.formations.graphql.bank_service.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 * Utility class to generate BCrypt password hashes for SQL insertion
 * Run this as a standalone program to generate password hashes
 */
public class PasswordHashGenerator {
    
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        
        // Generate hashes for default users
        System.out.println("=== BCrypt Password Hashes ===\n");
        
        System.out.println("Agent (password: agent123):");
        System.out.println(encoder.encode("agent123"));
        System.out.println();
        
        System.out.println("Client1 (password: client123):");
        System.out.println(encoder.encode("client123"));
        System.out.println();
        
        System.out.println("Client2 (password: client456):");
        System.out.println(encoder.encode("client456"));
        System.out.println();
        
        // Generate hash for custom password if provided
        if (args.length > 0) {
            String customPassword = args[0];
            System.out.println("Custom password (" + customPassword + "):");
            System.out.println(encoder.encode(customPassword));
        }
    }
}

