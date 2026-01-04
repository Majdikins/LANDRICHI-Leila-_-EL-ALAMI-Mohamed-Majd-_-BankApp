package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.TransferRequest;

public interface ITransferService {
    void executeTransfer(String username, TransferRequest request);
}

