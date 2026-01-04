package ma.formations.graphql.bank_service.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import ma.formations.graphql.bank_service.model.Operation;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OperationDTO {
    private Long id;
    private String intitule;
    private Operation.OperationType type;
    private BigDecimal montant;
    private LocalDateTime dateOperation;
    private String ribDestinataire;
    private String motif;
}

