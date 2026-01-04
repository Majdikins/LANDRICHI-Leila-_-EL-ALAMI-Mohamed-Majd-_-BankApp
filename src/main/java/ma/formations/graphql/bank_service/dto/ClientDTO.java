package ma.formations.graphql.bank_service.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClientDTO {

    private Long id;

    @NotBlank(message = "Le nom est obligatoire")
    private String nom;

    @NotBlank(message = "Le prénom est obligatoire")
    private String prenom;

    @NotBlank(message = "Le numéro d'identité est obligatoire")
    private String numeroIdentite;

    @NotNull(message = "La date anniversaire est obligatoire")
    private LocalDate dateAnniversaire;

    @NotBlank(message = "L'adresse mail est obligatoire")
    @Email(message = "L'adresse mail doit être valide")
    private String adresseMail;

    @NotBlank(message = "L'adresse postale est obligatoire")
    private String adressePostale;
}
