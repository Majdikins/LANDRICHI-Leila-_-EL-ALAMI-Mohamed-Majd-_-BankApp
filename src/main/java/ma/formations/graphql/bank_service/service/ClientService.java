package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.ClientDTO;
import ma.formations.graphql.bank_service.model.Client;
import ma.formations.graphql.bank_service.model.User;
import ma.formations.graphql.bank_service.repository.ClientRepository;
import ma.formations.graphql.bank_service.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@Transactional
public class ClientService implements IClientService {
    
    @Autowired
    private ClientRepository clientRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ModelMapper modelMapper;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private EmailService emailService;
    
    @Override
    public ClientDTO createClient(ClientDTO clientDTO) {
        // RG_4: Check if numeroIdentite is unique
        if (clientRepository.existsByNumeroIdentite(clientDTO.getNumeroIdentite())) {
            throw new RuntimeException("Le numéro d'identité existe déjà");
        }
        
        // RG_6: Check if email is unique
        if (clientRepository.existsByAdresseMail(clientDTO.getAdresseMail())) {
            throw new RuntimeException("L'adresse mail existe déjà");
        }
        
        // Create user account
        String username = generateUsername(clientDTO.getPrenom(), clientDTO.getNom());
        String password = generatePassword();
        
        User user = User.builder()
                .username(username)
                .password(passwordEncoder.encode(password))
                .role(User.Role.CLIENT)
                .build();
        
        user = userRepository.save(user);
        
        // Create client
        Client client = modelMapper.map(clientDTO, Client.class);
        client.setUser(user);
        client = clientRepository.save(client);
        
        // RG_7: Send email with login and password
        emailService.sendClientCredentials(clientDTO.getAdresseMail(), username, password);
        
        return modelMapper.map(client, ClientDTO.class);
    }
    
    private String generateUsername(String prenom, String nom) {
        String base = (prenom + "." + nom).toLowerCase().replaceAll("\\s+", "");
        String username = base;
        int counter = 1;
        while (userRepository.existsByUsername(username)) {
            username = base + counter;
            counter++;
        }
        return username;
    }
    
    private String generatePassword() {
        return UUID.randomUUID().toString().substring(0, 12);
    }
}

