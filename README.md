# shopEZ - Production-Ready B2C E-Commerce Marketplace (MERN Stack)

shopEZ is a zero-compromise, premium B2C e-commerce marketplace featuring isolated Customer, Seller, and Admin portals. The system supports full-text catalog search, variant inventory locks, JWT auth with refresh token rotation, in-app notifications via WebSockets, and Stripe/Razorpay checkout emulations.

---

## 1. System Architecture

- **Frontend**: React.js, Tailwind CSS, Redux Toolkit, React Query (TanStack), Framer Motion (premium visuals)
- **Backend**: Node.js, Express.js, Winston logs, Express Rate Limit, Helmet security protection
- **Database**: MongoDB (Mongoose schemas, compound text indexing, pre-validate slugifiers, aggregation hooks)
- **Notifications**: WebSocket alerts via Socket.io, Nodemailer email verification / invoices
- **Containerization**: Docker Compose for orchestrating database, backend, and frontend containers

---

## 2. Directory Layout

```
d:/final
├── .github/workflows/        # CI/CD pipelines
│   └── ci-cd.yml
├── backend/                  # Node/Express API Server
│   ├── src/
│   │   ├── config/          # Connection setups (db)
│   │   ├── controllers/     # Route logic
│   │   ├── middleware/      # Guards, NoSQL sanitize, error handlers
│   │   ├── models/          # Mongoose schema definitions
│   │   ├── routes/          # Express route endpoints
│   │   ├── services/        # Third party APIs (Stripe, Razorpay, Socket)
│   │   ├── utils/           # Winston logger, helpers, tokens
│   │   └── validators/      # Express Validator rules
│   ├── tests/               # Jest & Supertest scripts
│   ├── Dockerfile
│   ├── .env.example
│   └── package.json
├── frontend/                 # React client SPA (Vite)
│   ├── src/
│   │   ├── components/      # UI layouts and common components (header, cart drawer)
│   │   ├── context/         # Socket clients, toast notifications
│   │   ├── redux/           # Redux Toolkit Slices (auth, cart)
│   │   ├── pages/           # Portals and Home screen views
│   │   ├── services/        # Axios API client interceptor
│   │   └── utils/           # Format helpers
│   ├── index.html
│   ├── tailwind.config.js
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
├── DEPLOYMENT.md             # Production deployment guide
└── README.md                 # Project README
```

---

## 3. Configuration & Startup

### Step A: Configuration files
Copy environment blueprints to local configuration files:
- Backend: copy `backend/.env.example` to `backend/.env`
- Frontend: copy `frontend/.env.example` to `frontend/.env`

### Step B: Install dependencies
Run install in both monorepo folders:
```bash
# Inside backend/
npm install

# Inside frontend/
npm install
```

### Step C: Seed Database
Seed initial mock categories, products with variants, and verification user accounts:
```bash
# Inside backend/
node src/utils/seed.js
```

This generates these test credentials:
- **Administrator**: `admin@shopez.com` / `password123`
- **Seller Store**: `seller@shopez.com` / `password123`
- **Customer**: `customer@shopez.com` / `password123`

### Step D: Running Locally
Launch both servers:
```bash
# Start backend server (port 5000)
# Inside backend/
node src/app.js

# Start frontend Vite server (port 5173)
# Inside frontend/
npx vite
```

---

## 4. Running with Docker Compose

To boot up the entire stack including a local MongoDB instance container:
```bash
# From the root workspace folder
docker compose up --build -d
```
Access the application at `http://localhost:5173`.

---

## 5. Verification & Tests

Verify API calls and route schemas:
```bash
# Inside backend/
$env:NODE_ENV="test"; npx jest --runInBand --detectOpenHandles --forceExit
```
The test runner executes Jest integration suites on Express routing maps.
