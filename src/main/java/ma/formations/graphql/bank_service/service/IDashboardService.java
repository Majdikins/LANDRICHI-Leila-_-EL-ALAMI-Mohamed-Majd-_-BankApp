package ma.formations.graphql.bank_service.service;

import ma.formations.graphql.bank_service.dto.DashboardDTO;

public interface IDashboardService {

    DashboardDTO getDashboard(String username, String rib, int page, int size);
}
