package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.ClientDTO;

public interface IClientService {
    ClientDTO createClient(ClientDTO clientDTO);
}

