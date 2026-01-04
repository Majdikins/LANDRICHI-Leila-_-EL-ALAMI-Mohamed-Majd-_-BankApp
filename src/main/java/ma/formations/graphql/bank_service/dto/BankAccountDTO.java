package ma.formations.graphql.bank_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import ma.formations.graphql.bank_service.model.BankAccount;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BankAccountDTO {
    private Long id;
    private String rib;
    private BigDecimal solde;
    private BankAccount.AccountStatus status;
    private String clientNumeroIdentite;
}

