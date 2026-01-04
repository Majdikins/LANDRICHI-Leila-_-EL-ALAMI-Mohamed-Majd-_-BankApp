package ma.formations.graphql.bank_service.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import ma.formations.graphql.bank_service.dto.DashboardDTO;
import ma.formations.graphql.bank_service.dto.TransferRequest;
import ma.formations.graphql.bank_service.security.JwtUtil;
import ma.formations.graphql.bank_service.service.IDashboardService;
import ma.formations.graphql.bank_service.service.ITransferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/client")
@CrossOrigin(origins = "*")
public class ClientController {

    @Autowired
    private IDashboardService dashboardService;

    @Autowired
    private ITransferService transferService;

    @Autowired
    private JwtUtil jwtUtil;

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard(
            @RequestParam(required = false) String rib,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            HttpServletRequest request) {
        try {
            String token = extractToken(request);
            if (token == null || jwtUtil.isTokenExpired(token)) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body("Session invalide, veuillez s'authentifier");
            }

            String username = jwtUtil.extractUsername(token);
            DashboardDTO dashboard = dashboardService.getDashboard(username, rib, page, size);
            return ResponseEntity.ok(dashboard);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping("/transfer")
    public ResponseEntity<?> executeTransfer(
            @Valid @RequestBody TransferRequest transferRequest,
            HttpServletRequest request) {
        try {
            String token = extractToken(request);
            if (token == null || jwtUtil.isTokenExpired(token)) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body("Session invalide, veuillez s'authentifier");
            }

            String username = jwtUtil.extractUsername(token);
            transferService.executeTransfer(username, transferRequest);
            return ResponseEntity.ok("Virement effectué avec succès");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    private String extractToken(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<String> handleAccessDenied() {
        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body("Vous n'avez pas le droit d'accéder à cette fonctionnalité. Veuillez contacter votre administrateur");
    }
}
