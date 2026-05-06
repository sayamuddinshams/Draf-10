frontend/
│
├── public/
│
├── src/
│   │
│   ├── assets/               # images, icons, logos
│   │
│   ├── components/           # reusable UI components
│   │   ├── ui/               # shadcn components (auto-generated)
│   │   ├── layout/          # Navbar, Footer, Sidebar
│   │   ├── common/          # buttons, loaders, cards
│   │
│   ├── pages/               # route pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── PropertyDetails.jsx
│   │   ├── Search.jsx
│   │   ├── Dashboard/
│   │       ├── TenantDashboard.jsx
│   │       ├── OwnerDashboard.jsx
│   │       ├── AdminDashboard.jsx
│   │
│   ├── routes/              # routing setup
│   │   ├── AppRoutes.jsx
│   │
│   ├── services/            # API calls (axios)
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── propertyService.js
│   │
│   ├── context/             # global state (auth/user)
│   │   ├── AuthContext.jsx
│   │
│   ├── hooks/               # custom hooks
│   │   ├── useAuth.js
│   │
│   ├── lib/                # utilities (shadcn utils already here)
│   │   ├── utils.js
│   │
│   ├── utils/              # helper functions
│   │   ├── formatPrice.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│
├── vite.config.js
├── jsconfig.json
├── package.json
└── tailwind.config.js