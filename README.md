# Dashboard Oodanas

Aplikasi dashboard produk dengan management admin menggunakan Express.js dan MySQL.

## 🚀 Fitur

- **User Dashboard**: Tampilan produk dengan kolom Paket, Area 1-4, Stok, dan Harga
- **Admin Panel**: Management produk dengan login authentication
- **Search Functionality**: Pencarian berdasarkan paket atau area
- **Responsive Design**: Bootstrap 5 dengan Font Awesome icons
- **Database**: MySQL dengan struktur Area 1-4 untuk kuota

## 🛠️ Teknologi

- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Template Engine**: EJS
- **Authentication**: Express Session + bcryptjs
- **Styling**: Bootstrap 5 + Font Awesome
- **Testing**: Jest + Supertest
- **CI/CD**: GitHub Actions
- **Containerization**: Docker

## 📋 Prerequisites

- Node.js >= 16.0.0
- npm >= 8.0.0
- MySQL >= 8.0
- Git

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/dashboard-oodanas.git
cd dashboard-oodanas
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment
```bash
cp config.env.example config.env
# Edit config.env dengan konfigurasi database Anda
```

### 4. Setup Database
```bash
# Jalankan script database
mysql -u root -p < update-area-column.sql
```

### 5. Run Application
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## 🧪 Testing

### Run Tests
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Test Coverage
```bash
# Generate coverage report
npm run test:coverage

# Coverage threshold: 70%
```

## 🔍 Code Quality

### Linting
```bash
# Check code style
npm run lint

# Fix code style issues
npm run lint:fix
```

### Formatting
```bash
# Format code
npm run format

# Check formatting
npm run format:check
```

## 🐳 Docker

### Development Environment
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Production Build
```bash
# Build image
docker build -t dashboard-oodanas .

# Run container
docker run -p 3000:3000 dashboard-oodanas
```

## 🚀 CI/CD Pipeline

### GitHub Actions Workflows

#### 1. Main CI/CD Pipeline (`.github/workflows/ci-cd.yml`)
- **Trigger**: Push ke `main`/`develop` atau Pull Request
- **Jobs**:
  - **Test**: Testing dengan multiple Node.js versions
  - **Security**: Security audit dan Snyk scan
  - **Build**: Build aplikasi dan create artifacts
  - **Deploy Staging**: Auto-deploy ke staging dari branch `develop`
  - **Deploy Production**: Auto-deploy ke production dari branch `main`

#### 2. Database Migration (`.github/workflows/database-migration.yml`)
- **Trigger**: Manual workflow dispatch
- **Features**: Database migration untuk staging/production

### Deployment Environments

#### Staging
- **Branch**: `develop`
- **Auto-deploy**: ✅
- **URL**: `https://staging.yourapp.com`

#### Production
- **Branch**: `main`
- **Auto-deploy**: ✅
- **URL**: `https://yourapp.com`

### Required Secrets

Tambahkan secrets berikut di GitHub repository settings:

```bash
# Database
DB_HOST=your-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_NAME=your-db-name
DB_PORT=3306

# Security
SNYK_TOKEN=your-snyk-token

# Deployment
DEPLOY_SSH_KEY=your-ssh-private-key
DEPLOY_HOST=your-server.com
DEPLOY_USER=deploy
```

## 📦 Deployment

### Manual Deployment
```bash
# Staging
./scripts/deploy.sh staging

# Production
./scripts/deploy.sh production
```

### Systemd Service
```bash
# Copy service file
sudo cp deployment/dashboard-oodanas.service /etc/systemd/system/

# Enable and start service
sudo systemctl enable dashboard-oodanas
sudo systemctl start dashboard-oodanas

# Check status
sudo systemctl status dashboard-oodanas
```

## 🔧 Development

### Project Structure
```
dashboard-oodanas/
├── .github/              # GitHub Actions workflows
├── config/               # Database configuration
├── deployment/           # Deployment files
├── middleware/           # Express middleware
├── public/               # Static files
├── routes/               # Express routes
├── scripts/              # Deployment scripts
├── tests/                # Test files
├── views/                # EJS templates
├── app.js               # Main application
├── docker-compose.yml   # Docker development
├── Dockerfile           # Docker production
└── package.json         # Dependencies
```

### Branch Strategy
- **`main`**: Production-ready code
- **`develop`**: Development integration
- **`feature/*`**: New features
- **`hotfix/*`**: Production fixes

### Commit Convention
```
feat: add new feature
fix: bug fix
docs: documentation update
style: code formatting
refactor: code refactoring
test: add tests
chore: maintenance tasks
```

## 📊 Monitoring & Health Checks

### Health Check Endpoint
```bash
GET /health
```

### Logs
```bash
# Application logs
sudo journalctl -u dashboard-oodanas -f

# Docker logs
docker-compose logs -f app
```

## 🔒 Security

### Security Features
- Password hashing dengan bcryptjs
- Session management
- Input validation
- SQL injection protection
- XSS protection

### Security Scanning
- **npm audit**: Dependency vulnerability check
- **Snyk**: Advanced security scanning
- **GitHub Dependabot**: Automated dependency updates

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/dashboard-oodanas/issues)
- **Documentation**: [Wiki](https://github.com/yourusername/dashboard-oodanas/wiki)
- **Email**: support@yourapp.com

---

**Dashboard Oodanas** - Dibuat dengan ❤️ menggunakan Express.js
