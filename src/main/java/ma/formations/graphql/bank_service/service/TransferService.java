package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.TransferRequest;
import ma.formations.graphql.bank_service.model.BankAccount;
import ma.formations.graphql.bank_service.model.Client;
import ma.formations.graphql.bank_service.model.Operation;
import ma.formations.graphql.bank_service.repository.BankAccountRepository;
import ma.formations.graphql.bank_service.repository.ClientRepository;
import ma.formations.graphql.bank_service.repository.OperationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional
public class TransferService implements ITransferService {
    
    @Autowired
    private BankAccountRepository bankAccountRepository;
    
    @Autowired
    private ClientRepository clientRepository;
    
    @Autowired
    private OperationRepository operationRepository;
    
    @Override
    public void executeTransfer(String username, TransferRequest request) {
        Client client = clientRepository.findByUserUsername(username)
                .orElseThrow(() -> new RuntimeException("Client not found"));
        
        BankAccount sourceAccount = bankAccountRepository.findByRib(request.getRib())
                .orElseThrow(() -> new RuntimeException("Compte source non trouvé"));
        
        // Verify account belongs to client
        if (!sourceAccount.getClient().getId().equals(client.getId())) {
            throw new RuntimeException("Ce compte ne vous appartient pas");
        }
        
        // RG_11: Check if account is not blocked or closed
        if (sourceAccount.getStatus() != BankAccount.AccountStatus.OUVERT) {
            throw new RuntimeException("Le compte bancaire ne doit pas être bloqué ou clôturé");
        }
        
        // RG_12: Check if balance is sufficient
        if (sourceAccount.getSolde().compareTo(request.getMontant()) < 0) {
            throw new RuntimeException("Le solde du compte doit être supérieur au montant du virement");
        }
        
        BankAccount destinationAccount = bankAccountRepository.findByRib(request.getRibDestinataire())
                .orElseThrow(() -> new RuntimeException("Compte destinataire non trouvé"));
        
        if (destinationAccount.getStatus() != BankAccount.AccountStatus.OUVERT) {
            throw new RuntimeException("Le compte destinataire n'est pas ouvert");
        }
        
        // RG_13: Debit source account
        sourceAccount.setSolde(sourceAccount.getSolde().subtract(request.getMontant()));
        bankAccountRepository.save(sourceAccount);
        
        // RG_14: Credit destination account
        destinationAccount.setSolde(destinationAccount.getSolde().add(request.getMontant()));
        bankAccountRepository.save(destinationAccount);
        
        LocalDateTime now = LocalDateTime.now();
        
        // RG_15: Trace debit operation
        Operation debitOperation = Operation.builder()
                .intitule("Virement vers " + request.getRibDestinataire() + (request.getMotif() != null ? " - " + request.getMotif() : ""))
                .type(Operation.OperationType.DEBIT)
                .montant(request.getMontant())
                .dateOperation(now)
                .bankAccount(sourceAccount)
                .ribDestinataire(request.getRibDestinataire())
                .motif(request.getMotif())
                .build();
        operationRepository.save(debitOperation);
        
        // RG_15: Trace credit operation
        Operation creditOperation = Operation.builder()
                .intitule("Virement en votre faveur de " + sourceAccount.getRib() + (request.getMotif() != null ? " - " + request.getMotif() : ""))
                .type(Operation.OperationType.CREDIT)
                .montant(request.getMontant())
                .dateOperation(now)
                .bankAccount(destinationAccount)
                .ribDestinataire(request.getRibDestinataire())
                .motif(request.getMotif())
                .build();
        operationRepository.save(creditOperation);
    }
}

