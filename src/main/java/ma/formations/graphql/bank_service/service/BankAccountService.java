package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.BankAccountDTO;
import ma.formations.graphql.bank_service.model.BankAccount;
import ma.formations.graphql.bank_service.model.Client;
import ma.formations.graphql.bank_service.repository.BankAccountRepository;
import ma.formations.graphql.bank_service.repository.ClientRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Service
@Transactional
public class BankAccountService implements IBankAccountService {
    
    @Autowired
    private BankAccountRepository bankAccountRepository;
    
    @Autowired
    private ClientRepository clientRepository;
    
    @Autowired
    private ModelMapper modelMapper;
    
    @Override
    public BankAccountDTO createBankAccount(BankAccountDTO bankAccountDTO) {
        // RG_8: Check if client exists
        Client client = clientRepository.findByNumeroIdentite(bankAccountDTO.getClientNumeroIdentite())
                .orElseThrow(() -> new RuntimeException("Le numéro d'identité n'existe pas"));
        
        // RG_9: Validate RIB (basic validation - should be 24 characters)
        if (bankAccountDTO.getRib() == null || bankAccountDTO.getRib().length() != 24) {
            throw new RuntimeException("Le RIB doit être valide (24 caractères)");
        }
        
        // Check if RIB already exists
        if (bankAccountRepository.existsByRib(bankAccountDTO.getRib())) {
            throw new RuntimeException("Le RIB existe déjà");
        }
        
        // RG_10: Create account with status "OUVERT"
        BankAccount bankAccount = BankAccount.builder()
                .rib(bankAccountDTO.getRib())
                .solde(bankAccountDTO.getSolde() != null ? bankAccountDTO.getSolde() : BigDecimal.ZERO)
                .status(BankAccount.AccountStatus.OUVERT)
                .client(client)
                .build();
        
        bankAccount = bankAccountRepository.save(bankAccount);
        
        return modelMapper.map(bankAccount, BankAccountDTO.class);
    }
}

