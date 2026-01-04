package ma.formations.graphql.bank_service.repository;

import ma.formations.graphql.bank_service.model.Operation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OperationRepository extends JpaRepository<Operation, Long> {
    List<Operation> findByBankAccountRibOrderByDateOperationDesc(String rib);
    Page<Operation> findByBankAccountRibOrderByDateOperationDesc(String rib, Pageable pageable);
    List<Operation> findByBankAccountIdOrderByDateOperationDesc(Long bankAccountId);
}

