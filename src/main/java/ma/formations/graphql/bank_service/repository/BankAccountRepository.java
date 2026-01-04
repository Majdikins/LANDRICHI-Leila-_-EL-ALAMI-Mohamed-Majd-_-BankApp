package ma.formations.graphql.bank_service.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import ma.formations.graphql.bank_service.model.BankAccount;

@Repository
public interface BankAccountRepository extends JpaRepository<BankAccount, Long> {
    Optional<BankAccount> findByRib(String rib);
    List<BankAccount> findByClientId(Long clientId);
    List<BankAccount> findByClientUserUsername(String username);
    boolean existsByRib(String rib);
    Long countByStatus(BankAccount.AccountStatus status);
}

