package ma.formations.graphql.bank_service.service;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import ma.formations.graphql.bank_service.dto.BankAccountDTO;
import ma.formations.graphql.bank_service.dto.DashboardDTO;
import ma.formations.graphql.bank_service.dto.OperationDTO;
import ma.formations.graphql.bank_service.model.BankAccount;
import ma.formations.graphql.bank_service.model.Client;
import ma.formations.graphql.bank_service.model.Operation;
import ma.formations.graphql.bank_service.repository.BankAccountRepository;
import ma.formations.graphql.bank_service.repository.ClientRepository;
import ma.formations.graphql.bank_service.repository.OperationRepository;

@Service
@Transactional(readOnly = true)
public class DashboardService implements IDashboardService {

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private BankAccountRepository bankAccountRepository;

    @Autowired
    private OperationRepository operationRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public DashboardDTO getDashboard(String username, String rib, int page, int size) {
        Client client = clientRepository.findByUserUsername(username)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        List<BankAccount> clientAccounts = bankAccountRepository.findByClientId(client.getId());

        if (clientAccounts.isEmpty()) {
            throw new RuntimeException("Aucun compte bancaire trouvé");
        }

        BankAccount selectedAccount;
        if (rib != null && !rib.isEmpty()) {
            selectedAccount = bankAccountRepository.findByRib(rib)
                    .orElseThrow(() -> new RuntimeException("Compte bancaire non trouvé"));

            // Verify the account belongs to the client
            if (!selectedAccount.getClient().getId().equals(client.getId())) {
                throw new RuntimeException("Ce compte ne vous appartient pas");
            }
        } else {
            // Get the most recently moved account
            selectedAccount = clientAccounts.stream()
                    .max(Comparator.comparing(account -> {
                        var operations = operationRepository.findByBankAccountIdOrderByDateOperationDesc(account.getId());
                        return operations.isEmpty() ? null : operations.get(0).getDateOperation();
                    }, Comparator.nullsLast(Comparator.naturalOrder())))
                    .orElse(clientAccounts.get(0));
        }

        // Get operations with pagination
        Pageable pageable = PageRequest.of(page, size);
        Page<Operation> operationsPage = operationRepository
                .findByBankAccountRibOrderByDateOperationDesc(selectedAccount.getRib(), pageable);

        List<OperationDTO> operations = operationsPage.getContent()
                .stream()
                .map(op -> modelMapper.map(op, OperationDTO.class))
                .collect(Collectors.toList());

        List<BankAccountDTO> bankAccounts = clientAccounts.stream()
                .map(account -> modelMapper.map(account, BankAccountDTO.class))
                .collect(Collectors.toList());

        return DashboardDTO.builder()
                .rib(selectedAccount.getRib())
                .solde(selectedAccount.getSolde())
                .operations(operations)
                .bankAccounts(bankAccounts)
                .currentPage(page)
                .totalPages(operationsPage.getTotalPages())
                .totalOperations(operationsPage.getTotalElements())
                .clientNom(client.getNom())
                .clientPrenom(client.getPrenom())
                .build();
    }
}
