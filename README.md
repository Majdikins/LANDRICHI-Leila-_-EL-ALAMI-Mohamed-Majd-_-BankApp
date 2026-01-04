# Majd & Leila Bank - Banking Application

Application web de gestion bancaire développée avec Spring Boot 3 et React JS.

## Architecture

### Backend
- **Framework**: Spring Boot 3.5.7
- **Security**: Spring Security avec JWT (JJWT)
- **Database**: PostgreSQL
- **ORM**: Spring Data JPA
- **Design Patterns**: IOC, AOP, DTO

### Frontend
- **Framework**: React JS
- **Bank Name**: Majd & Leila Bank
- **UI**: Bootstrap 5
- **Routing**: React Router DOM

## Prérequis

- Java 17+
- Maven 3.6+
- PostgreSQL 12+
- Node.js 16+ et npm (pour le frontend React)

## Configuration

### 1. Base de données PostgreSQL

Créer une base de données PostgreSQL :

```bash
# Se connecter à PostgreSQL
psql -U postgres

# Créer la base de données
CREATE DATABASE bank_db;

# Les tables seront créées automatiquement par Hibernate au premier démarrage
```

Voir `IMPLEMENTATION_SUMMARY.md` pour plus de détails sur la configuration PostgreSQL.

### 2. Configuration application.properties

Modifier `src/main/resources/application.properties` avec vos paramètres :
- URL de la base de données PostgreSQL
- Nom d'utilisateur et mot de passe PostgreSQL
- Configuration email (pour l'envoi des identifiants)

### 3. Exécution Backend

```bash
mvn clean install
mvn spring-boot:run
```

Le backend sera accessible sur `http://localhost:8080`

### 4. Exécution Frontend React

```bash
cd frontend
npm install
npm start
```

Le frontend sera accessible sur `http://localhost:3000`

**Utilisateur agent par défaut:** `agent` / `agent123`

## API Endpoints

### Authentification
- `POST /api/auth/login` - Connexion
- `POST /api/auth/change-password` - Changer le mot de passe

### Agent Guichet
- `POST /api/agent/clients` - Créer un nouveau client
- `POST /api/agent/bank-accounts` - Créer un nouveau compte bancaire

### Client
- `GET /api/client/dashboard?rib=xxx` - Consulter le tableau de bord
- `POST /api/client/transfer` - Effectuer un virement

## Structure du Projet

```
bank-service/
├── frontend/           # Application React
│   ├── src/
│   │   ├── components/  # Composants React
│   │   ├── context/      # Context API (AuthContext)
│   │   ├── services/     # Services API (axios)
│   │   └── App.js
│   └── package.json
├── src/main/java/ma/formations/graphql/bank_service/
│   ├── model/          # Entités JPA
│   ├── dto/            # Data Transfer Objects
│   ├── repository/     # Interfaces Spring Data JPA
│   ├── service/        # Couche service (logique métier)
│   ├── controller/     # Controllers REST
│   ├── security/       # Configuration Spring Security et JWT
│   ├── config/         # Configuration (ModelMapper, etc.)
│   └── exception/      # Gestion des exceptions
└── src/main/resources/
    └── application.properties
```

## Fonctionnalités Implémentées

### UC-1 : Authentification
- ✅ Gestion des profils CLIENT et AGENT_GUICHET
- ✅ Authentification JWT avec expiration de 1 heure
- ✅ Changement de mot de passe
- ✅ Messages d'erreur appropriés

### UC-2 : Ajouter un nouveau client
- ✅ Validation des règles métier (RG_4, RG_5, RG_6)
- ✅ Génération automatique des identifiants
- ✅ Envoi d'email avec les identifiants (RG_7)

### UC-3 : Nouveau compte bancaire
- ✅ Validation du RIB (RG_9)
- ✅ Vérification de l'existence du client (RG_8)
- ✅ Création avec statut "Ouvert" (RG_10)

### UC-4 : Tableau de bord Client
- ✅ Affichage du RIB et solde
- ✅ Liste des 10 dernières opérations
- ✅ Gestion des comptes multiples
- ✅ Pagination

### UC-5 : Nouveau virement
- ✅ Validation des règles métier (RG_11 à RG_15)
- ✅ Traçabilité des opérations
- ✅ Débit et crédit automatiques

## Pages React Disponibles

- `/login` - Page de connexion
- `/client/dashboard` - Tableau de bord client (affiche RIB, solde, dernières opérations)
- `/client/transfer` - Formulaire de virement
- `/agent/dashboard` - Tableau de bord agent
- `/agent/create-client` - Formulaire de création de client
- `/agent/create-account` - Formulaire de création de compte bancaire
- `/change-password` - Changement de mot de passe

## Sécurité

- Authentification JWT pour tous les endpoints REST API
- Les tokens JWT expirent après 1 heure
- Les mots de passe sont cryptés avec BCrypt
- Gestion des rôles et permissions (CLIENT, AGENT_GUICHET)
- CORS configuré pour `http://localhost:3000` (frontend React)
- Protection CSRF désactivée (stateless avec JWT)

## Communication Frontend-Backend

- Communication via REST API
- Authentification avec JWT stocké dans localStorage
- Toutes les requêtes incluent le header `Authorization: Bearer <token>`
- Gestion automatique de la déconnexion en cas de token expiré

## Notes

- Le nom de la banque "Majd & Leila Bank" est intégré dans tous les composants React
- L'application respecte les bonnes pratiques : IOC, AOP, DTO
- Les tables PostgreSQL sont créées automatiquement au premier démarrage
- Voir `IMPLEMENTATION_SUMMARY.md` pour plus de détails sur l'implémentation

