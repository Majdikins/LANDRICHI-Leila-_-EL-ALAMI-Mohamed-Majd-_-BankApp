package ma.formations.graphql.bank_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StatisticsDTO {
    private Long totalClients;
    private Long totalAccounts;
    private Long activeAccounts;
    private Long totalOperations;
}

