package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.BankAccountDTO;

public interface IBankAccountService {
    BankAccountDTO createBankAccount(BankAccountDTO bankAccountDTO);
}

