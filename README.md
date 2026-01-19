# TalTech University Marketplace

## Project Description

TalTech University Marketplace is a fully functional web-based marketplace platform designed exclusively for students and staff of Tallinn University of Technology (TalTech). Inspired by Facebook Marketplace, this platform aims to provide a safe, convenient, and university-focused environment for users to buy, sell, and trade goods and services within the campus community.

Key features include secure authentication with TalTech email verification, product listings with rich details and images, advanced search and filtering, integrated payment processing, and a complete order management system. Users can communicate directly through in-app messaging, track orders, and manage profiles and listings with a modern, responsive user interface.

The project is backend-heavy and leverages a robust database for handling users, products, orders, payments, and messaging. It also emphasizes security, user privacy, and smooth integration with essential university and third-party services to ensure reliability and compliance with EU regulations.

Whether you're looking to buy textbooks, sell electronics, or find campus services, TalTech University Marketplace is built to support all your campus trading needs with trust and efficiency.

## Core Features
- Secure login and registration (TalTech email verification)
- Product listing management (create, edit, delete)
- Advanced search and filtering
- Integrated payment and order tracking
- In-app messaging between buyers and sellers
- Seller dashboard and analytics
- Buyer wishlist and purchase history
- Admin panel for moderation and analytics
- Responsive design for all devices

## Technical Highlights
- Backend-heavy architecture using PostgreSQL
- RESTful API with authentication and authorization
- Integration with payment gateways (Stripe, bank links)
- Email and notification system
- GDPR and PCI compliance

---

## 🚀 How to Run the Application

### Prerequisites

Before running the application, ensure you have the following installed:

- **Java 21** (Amazon Corretto or OpenJDK)
- **Node.js 18+** and npm
- **Docker Desktop** (for PostgreSQL database)
- **Git**

### Step 1: Clone the Repository

```bash
git clone https://gitlab.cs.taltech.ee/nametw/iti0302-2025-project.git
cd iti0302-2025-project
```

### Step 2: Start the Database

Start the PostgreSQL database using Docker Compose:

```bash
docker-compose up -d
```

Verify the database is running:

```bash
docker ps
```

**Database Connection Details:**
- Host: `localhost`
- Port: `5434`
- Database: `taltech_marketplace`
- Username: `postgres`
- Password: `docker`

### Step 3: Run the Backend

Navigate to the backend directory and start the Spring Boot application:

```bash
cd backend

# On macOS/Linux
./gradlew bootRun

# On Windows
gradlew.bat bootRun
```

The backend API will be available at **http://localhost:8081**

**Expected Output:**
```
Started Iti03022025ProjectApplication in X.XXX seconds
Tomcat started on port 8081 (http)
```

### Step 4: Run the Frontend

Open a new terminal window and navigate to the frontend directory:

```bash
cd frontend

# Install dependencies (first time only)
npm install

# Start the development server
npm run dev
```

The frontend will be available at **http://localhost:3000**

### Step 5: Verify the Application

1. Open your browser and navigate to **http://localhost:3000**
2. You should see the TalTech Marketplace homepage
3. Try registering a new user with an `@taltech.ee` email address
4. Test the login functionality

---

## 🔨 How to Build the Application

### Building the Backend

To create a production-ready JAR file:

```bash
cd backend

# Build the project
./gradlew build


The JAR file will be created in `backend/build/libs/`

**Run the production JAR:**
```bash
java -jar backend/build/libs/iti0302-2025-project-0.0.1-SNAPSHOT.jar
```

### Building the Frontend

To create a production build of the Next.js application:

```bash
cd frontend

# Install dependencies
npm install

# Create production build
npm run build

# Start production server
npm start
```

The optimized build will be created in the `.next/` directory.

### Building with Docker (Optional)

You can also build and run the entire application using Docker:

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d --build
```

---

## 🗄️ Database Management

### Accessing the Database

You can access the PostgreSQL database using any PostgreSQL client (pgAdmin, DBeaver, etc.):

**Connection Settings:**
- Host: `localhost`
- Port: `5434`
- Database: `taltech_marketplace`
- Username: `postgres`
- Password: `docker`

### Running SQL Queries

To run SQL queries directly:

```bash
# Connect to the database container
docker-compose exec postgres psql -U postgres -d taltech_marketplace

# View all tables
\dt

# Query users table
SELECT * FROM users;

# Exit
\q
```

### Database Migrations

The project uses **Liquibase** for database schema versioning. Migrations are automatically applied when the backend starts.

**Migration files location:**
```
backend/src/main/resources/db/changelog/
├── db.changelog-master.yaml
└── 001-create-users-table.yaml
```

### Using a shared database (team-wide)

To make the project use a shared (synced) PostgreSQL instance instead of each developer's local DB, follow these steps:

1. Obtain shared DB credentials from the team (host, port, database name, username, password).
2. Copy `.env.example` to `.env` in the repo root and fill in the shared credentials (DO NOT commit `.env`). Example contents:

```
SPRING_DATASOURCE_URL=jdbc:postgresql://SHARED_DB_HOST:5432/taltech_marketplace
SPRING_DATASOURCE_USERNAME=shared_user
SPRING_DATASOURCE_PASSWORD=shared_password

NEXT_PUBLIC_API_URL=http://localhost:8081/api
```

3. Start services (docker-compose will pass env vars to backend):

```bash
docker compose up -d
```

4. Alternatively, run backend locally with the same env vars exported before starting Gradle.

Security note: share real credentials only via a secure channel (1Password, Vault, private Slack channel); never commit them to git.


### Resetting the Database

If you need to reset the database:

```bash
# Stop and remove containers with volumes
docker-compose down -v

# Remove persistent data directory (if exists)
rm -rf postgres-data

# Start fresh
docker-compose up -d
```

---

## 🧪 Running Tests

### Backend Tests

```bash
cd backend

# Run all tests
./gradlew test

# Run tests with coverage report
./gradlew test jacocoTestReport

# View coverage report
open build/reports/jacoco/test/html/index.html
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

---

## 🐛 Troubleshooting

### Port Already in Use

If you encounter "port already in use" errors:

**Backend (port 8081):**
```bash
# Find process using port 8081
netstat -ano | findstr :8081

# Kill the process (Windows)
taskkill /PID <process_id> /F

# Or use a different port in application.properties
server.port=8082
```

**Frontend (port 3000):**
```bash
# Run on different port
PORT=3001 npm run dev
```

### Database Connection Failed

```bash
# Check if Docker is running
docker ps

# Restart the database container
docker-compose restart postgres

# View database logs
docker-compose logs postgres
```

### Liquibase Migration Errors

If you encounter "relation already exists" errors:

```bash
# Stop the backend
# Drop the database schema
docker-compose exec postgres psql -U postgres -d taltech_marketplace -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"

# Restart the backend
./gradlew bootRun
```

### Frontend Build Errors

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```


## 🛠️ Technology Stack

### Backend
- **Java 21** with Spring Boot 3.5.6
- **Spring Data JPA** for database access
- **Spring Security** for authentication
- **PostgreSQL 17** for data persistence
- **Liquibase** for database schema versioning
- **MapStruct** for entity-DTO mapping
- **Lombok** for reducing boilerplate code
- **Gradle** for build automation

### Frontend
- **Next.js 15** with React 19
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Axios** for API communication

### DevOps
- **Docker & Docker Compose** for containerization
- **GitHub Actions CI/CD** (workflows in `.github/workflows/`) for build/test and container image publishing to GHCR

## CI/CD Overview
Two GitHub Actions workflows are included:

1. **Backend CI** (`backend-ci.yml`)
	 - Triggers on pushes/pull requests touching `backend/**`
	 - Steps: checkout, JDK 21 setup, Gradle build & tests, artifact upload, Docker image build & push to `ghcr.io/<owner>/taltech-marketplace-backend:latest` on `main`.
2. **Frontend CI** (`frontend-ci.yml`)
	 - Triggers on pushes/pull requests touching `frontend/**`
	 - Steps: checkout, Node setup, install deps, lint, Next.js build, artifact upload, Docker image build & push to `ghcr.io/<owner>/taltech-marketplace-frontend:latest` on `main`.

### Required GitHub Secrets (if pushing to external registry like Docker Hub)
Add under repository Settings → Secrets and variables → Actions:

- `DOCKER_USERNAME` – your Docker Hub username
- `DOCKER_PASSWORD` – your Docker Hub access token/password

Current workflows use GitHub Container Registry (GHCR) with built-in `GITHUB_TOKEN`. To switch to Docker Hub replace the login/build steps:

```yaml
- name: Login to Docker Hub
	uses: docker/login-action@v3
	with:
		username: ${{ secrets.DOCKER_USERNAME }}
		password: ${{ secrets.DOCKER_PASSWORD }}

- name: Build image
	run: docker build -t ${{ secrets.DOCKER_USERNAME }}/taltech-marketplace-backend:latest backend

- name: Push image
	run: docker push ${{ secrets.DOCKER_USERNAME }}/taltech-marketplace-backend:latest
```

Repeat similarly in frontend workflow.

## Running Containers from GHCR
```bash
docker pull ghcr.io/<owner>/taltech-marketplace-backend:latest
docker run -p 8081:8081 ghcr.io/<owner>/taltech-marketplace-backend:latest

docker pull ghcr.io/<owner>/taltech-marketplace-frontend:latest
docker run -p 3000:3000 ghcr.io/<owner>/taltech-marketplace-frontend:latest
```

---

## 📄 License

This project is developed for TalTech University as part of the ITI0302 course.

---

*This project is developed for the TalTech community to streamline campus commerce and foster safer, more efficient trading among students and staff.*
