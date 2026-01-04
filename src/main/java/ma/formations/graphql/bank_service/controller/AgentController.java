package ma.formations.graphql.bank_service.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import ma.formations.graphql.bank_service.dto.BankAccountDTO;
import ma.formations.graphql.bank_service.dto.ClientDTO;
import ma.formations.graphql.bank_service.dto.StatisticsDTO;
import ma.formations.graphql.bank_service.model.BankAccount;
import ma.formations.graphql.bank_service.repository.BankAccountRepository;
import ma.formations.graphql.bank_service.repository.ClientRepository;
import ma.formations.graphql.bank_service.repository.OperationRepository;
import ma.formations.graphql.bank_service.service.IBankAccountService;
import ma.formations.graphql.bank_service.service.IClientService;

@RestController
@RequestMapping("/api/agent")
@CrossOrigin(origins = "*")
public class AgentController {
    
    @Autowired
    private IClientService clientService;
    
    @Autowired
    private IBankAccountService bankAccountService;
    
    @Autowired
    private ClientRepository clientRepository;
    
    @Autowired
    private BankAccountRepository bankAccountRepository;
    
    @Autowired
    private OperationRepository operationRepository;
    
    @PostMapping("/clients")
    public ResponseEntity<?> createClient(@Valid @RequestBody ClientDTO clientDTO) {
        try {
            ClientDTO createdClient = clientService.createClient(clientDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdClient);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
    
    @PostMapping("/bank-accounts")
    public ResponseEntity<?> createBankAccount(@Valid @RequestBody BankAccountDTO bankAccountDTO) {
        try {
            BankAccountDTO createdAccount = bankAccountService.createBankAccount(bankAccountDTO);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdAccount);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }
    
    @GetMapping("/statistics")
    public ResponseEntity<StatisticsDTO> getStatistics() {
        try {
            // Count total clients
            Long totalClients = clientRepository.count();
            
            // Count total accounts
            Long totalAccounts = bankAccountRepository.count();
            
            // Count active accounts (status = OUVERT)
            Long activeAccounts = bankAccountRepository.countByStatus(BankAccount.AccountStatus.OUVERT);
            
            // Count total operations
            Long totalOperations = operationRepository.count();
            
            StatisticsDTO statistics = StatisticsDTO.builder()
                    .totalClients(totalClients)
                    .totalAccounts(totalAccounts)
                    .activeAccounts(activeAccounts)
                    .totalOperations(totalOperations)
                    .build();
            
            return ResponseEntity.ok(statistics);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<String> handleAccessDenied() {
        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("Vous n'avez pas le droit d'accéder à cette fonctionnalité. Veuillez contacter votre administrateur");
    }
}

