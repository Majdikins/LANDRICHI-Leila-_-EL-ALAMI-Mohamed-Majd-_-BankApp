# React Project Structure

## New Organization

```
frontend/src/
├── pages/              # Page components (route-level components)
│   ├── Login.js
│   ├── AgentDashboard.js
│   ├── ClientDashboard.js
│   ├── CreateClient.js
│   ├── CreateAccount.js
│   ├── ClientTransfer.js
│   └── ChangePassword.js
│
├── components/         # Reusable components
│   ├── Navbar.js
│   └── PrivateRoute.js
│
├── context/           # React Context providers
│   └── AuthContext.js
│
├── services/          # API services
│   └── api.js
│
├── App.js             # Main app component with routing
├── index.js           # Entry point
└── index.css          # Global styles
```

## Changes Made

1. **Created `pages/` folder** - All route-level components moved here
2. **Kept `components/` folder** - Only reusable components (Navbar, PrivateRoute)
3. **Updated all imports** - All references updated to new paths
4. **Fixed links** - Changed `<a href>` to React Router `<Link>` in AgentDashboard

## Import Patterns

### Pages importing components:
```javascript
import Navbar from '../components/Navbar';
```

### Pages importing services:
```javascript
import api from '../services/api';
```

### Pages importing context:
```javascript
import { AuthContext } from '../context/AuthContext';
```

### App.js importing pages:
```javascript
import Login from './pages/Login';
import AgentDashboard from './pages/AgentDashboard';
// etc...
```

## Routes (unchanged)

All routes remain the same:
- `/login` - Login page
- `/agent/dashboard` - Agent dashboard
- `/agent/create-client` - Create client
- `/agent/create-account` - Create account
- `/client/dashboard` - Client dashboard
- `/client/transfer` - Client transfer
- `/change-password` - Change password

