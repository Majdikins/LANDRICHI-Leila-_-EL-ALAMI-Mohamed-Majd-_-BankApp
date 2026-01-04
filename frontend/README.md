# Majd & Leila Bank - Frontend React

Application React pour l'interface utilisateur de Majd & Leila Bank.

## Installation

```bash
cd frontend
npm install
```

## Démarrage

```bash
npm start
```

L'application sera accessible sur `http://localhost:3000`

## Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── Navbar.js
│   │   ├── PrivateRoute.js
│   │   ├── AgentDashboard.js
│   │   ├── CreateClient.js
│   │   ├── CreateAccount.js
│   │   ├── ClientDashboard.js
│   │   ├── ClientTransfer.js
│   │   └── ChangePassword.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
└── package.json
```

## Fonctionnalités

- ✅ Authentification avec JWT
- ✅ Tableau de bord Agent (création client/compte)
- ✅ Tableau de bord Client (consultation, virement)
- ✅ Changement de mot de passe
- ✅ Gestion des rôles et permissions
- ✅ Interface moderne avec Bootstrap

## Configuration

L'API backend doit être accessible sur `http://localhost:8080`

## Build pour production

```bash
npm run build
```

