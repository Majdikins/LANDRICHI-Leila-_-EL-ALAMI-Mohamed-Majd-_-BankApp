package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.AuthenticationRequest;
import ma.formations.graphql.bank_service.dto.AuthenticationResponse;
import ma.formations.graphql.bank_service.dto.ChangePasswordRequest;

public interface IAuthenticationService {
    AuthenticationResponse authenticate(AuthenticationRequest request);
    void changePassword(String username, ChangePasswordRequest request);
}

