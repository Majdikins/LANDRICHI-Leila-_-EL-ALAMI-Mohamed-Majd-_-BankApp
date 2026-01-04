package ma.formations.graphql.bank_service.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;

/**
 * Aspect pour la journalisation (logging) des méthodes de service et contrôleur.
 * Démontre l'utilisation d'AOP (Aspect-Oriented Programming) dans l'application.
 */
@Aspect
@Component
public class LoggingAspect {

    private static final Logger logger = LoggerFactory.getLogger(LoggingAspect.class);
    private static final DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    /**
     * Log avant l'exécution de toutes les méthodes de service
     */
    @Before("execution(* ma.formations.graphql.bank_service.service.*.*(..))")
    public void logBeforeServiceMethod(JoinPoint joinPoint) {
        String timestamp = LocalDateTime.now().format(formatter);
        String className = joinPoint.getTarget().getClass().getSimpleName();
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();
        
        logger.info("==> [{}] Appel de {}.{}() avec arguments: {}",
                timestamp,
                className,
                methodName,
                Arrays.toString(args));
    }

    /**
     * Log après le retour réussi d'une méthode de service
     */
    @AfterReturning(
            pointcut = "execution(* ma.formations.graphql.bank_service.service.*.*(..))",
            returning = "result")
    public void logAfterReturningServiceMethod(JoinPoint joinPoint, Object result) {
        String timestamp = LocalDateTime.now().format(formatter);
        String className = joinPoint.getTarget().getClass().getSimpleName();
        String methodName = joinPoint.getSignature().getName();
        
        logger.info("<== [{}] Retour de {}.{}() : {}",
                timestamp,
                className,
                methodName,
                result != null ? result.getClass().getSimpleName() : "void");
    }

    /**
     * Log après qu'une exception soit levée dans une méthode de service
     */
    @AfterThrowing(
            pointcut = "execution(* ma.formations.graphql.bank_service.service.*.*(..))",
            throwing = "error")
    public void logAfterThrowingServiceMethod(JoinPoint joinPoint, Throwable error) {
        String timestamp = LocalDateTime.now().format(formatter);
        String className = joinPoint.getTarget().getClass().getSimpleName();
        String methodName = joinPoint.getSignature().getName();
        
        logger.error("<!> [{}] Exception dans {}.{}() : {} - {}",
                timestamp,
                className,
                methodName,
                error.getClass().getSimpleName(),
                error.getMessage());
    }

    /**
     * Mesure le temps d'exécution des méthodes de contrôleur
     * Utilise @Around pour entourer complètement l'exécution de la méthode
     */
    @Around("execution(* ma.formations.graphql.bank_service.controller.*.*(..))")
    public Object logExecutionTime(ProceedingJoinPoint joinPoint) throws Throwable {
        String className = joinPoint.getTarget().getClass().getSimpleName();
        String methodName = joinPoint.getSignature().getName();
        
        long startTime = System.currentTimeMillis();
        
        Object result = joinPoint.proceed();
        
        long executionTime = System.currentTimeMillis() - startTime;
        
        logger.info("⏱ {}.{}() executé en {} ms",
                className,
                methodName,
                executionTime);
        
        return result;
    }

    /**
     * Log les opérations de création (pour audit)
     */
    @AfterReturning(
            pointcut = "execution(* ma.formations.graphql.bank_service.service.*.create*(..))",
            returning = "result")
    public void logCreationOperation(JoinPoint joinPoint, Object result) {
        String timestamp = LocalDateTime.now().format(formatter);
        String methodName = joinPoint.getSignature().getName();
        
        logger.info("📝 [{}] Opération de création: {} - Résultat: {}",
                timestamp,
                methodName,
                result != null ? result.getClass().getSimpleName() : "null");
    }

    /**
     * Log les transferts bancaires (pour audit de sécurité)
     */
    @Around("execution(* ma.formations.graphql.bank_service.service.TransferService.executeTransfer(..))")
    public Object logTransferOperation(ProceedingJoinPoint joinPoint) throws Throwable {
        String timestamp = LocalDateTime.now().format(formatter);
        Object[] args = joinPoint.getArgs();
        
        logger.info("💰 [{}] Début virement - Username: {}, Détails: {}",
                timestamp,
                args.length > 0 ? args[0] : "unknown",
                args.length > 1 ? args[1] : "unknown");
        
        try {
            Object result = joinPoint.proceed();
            logger.info("✅ [{}] Virement réussi", LocalDateTime.now().format(formatter));
            return result;
        } catch (Exception e) {
            logger.error("❌ [{}] Échec du virement: {}", 
                    LocalDateTime.now().format(formatter), 
                    e.getMessage());
            throw e;
        }
    }
}

