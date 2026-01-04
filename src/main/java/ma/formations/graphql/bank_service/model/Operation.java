package ma.formations.graphql.bank_service.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "operations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Operation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String intitule;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OperationType type;
    
    @Column(nullable = false, precision = 19, scale = 2)
    private BigDecimal montant;
    
    @Column(nullable = false)
    private LocalDateTime dateOperation;
    
    @ManyToOne
    @JoinColumn(name = "bank_account_id", nullable = false)
    private BankAccount bankAccount;
    
    @Column(nullable = true)
    private String ribDestinataire;
    
    @Column(nullable = true)
    private String motif;
    
    public enum OperationType {
        DEBIT, CREDIT
    }
}

