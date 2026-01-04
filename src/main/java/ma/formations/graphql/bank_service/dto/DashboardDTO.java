package ma.formations.graphql.bank_service.dto;

import java.math.BigDecimal;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardDTO {

    private String rib;
    private BigDecimal solde;
    private List<OperationDTO> operations;
    private List<BankAccountDTO> bankAccounts;
    private int currentPage;
    private int totalPages;
    private long totalOperations;
    private String clientNom;
    private String clientPrenom;
}
