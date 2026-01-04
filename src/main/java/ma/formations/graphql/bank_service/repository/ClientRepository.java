package ma.formations.graphql.bank_service.repository;

import ma.formations.graphql.bank_service.model.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {
    Optional<Client> findByNumeroIdentite(String numeroIdentite);
    Optional<Client> findByAdresseMail(String adresseMail);
    boolean existsByNumeroIdentite(String numeroIdentite);
    boolean existsByAdresseMail(String adresseMail);
    Optional<Client> findByUserUsername(String username);
}

