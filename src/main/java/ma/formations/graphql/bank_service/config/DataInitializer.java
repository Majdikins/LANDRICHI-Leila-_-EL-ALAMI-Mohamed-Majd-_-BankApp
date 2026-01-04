package ma.formations.graphql.bank_service.config;

import ma.formations.graphql.bank_service.model.User;
import ma.formations.graphql.bank_service.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        // Create default agent user if it doesn't exist
        if (!userRepository.existsByUsername("agent")) {
            User agent = User.builder()
                    .username("agent")
                    .password(passwordEncoder.encode("agent123"))
                    .role(User.Role.AGENT_GUICHET)
                    .build();
            userRepository.save(agent);
            System.out.println("Default agent user created: username=agent, password=agent123");
        }
    }
}

