# Healthcare Ecosystem Platform - Complete Setup Guide

## 🚀 Quick Start

### Option 1: Using Docker (Recommended)

```bash
# Navigate to project root
cd healthcare-ecosystem

# Build and run all services
docker-compose up --build

# Services will be available at:
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
# AI/ML Service: http://localhost:5001
# MongoDB: mongodb://localhost:27017
```

### Option 2: Manual Setup

#### Prerequisites
- Node.js 18+
- Python 3.11+
- MongoDB 5.0+
- npm or yarn

#### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
```

#### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Build TypeScript
npm run build

# Start development server
npm run dev
```

#### AI/ML Service Setup

```bash
cd ai-ml

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Start service
python api/app.py
```

## 📊 Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│          - Health Dashboard                              │
│          - AI Medical Assistant                          │
│          - Appointment Booking                           │
│          - Telemedicine Console                          │
│          - Emergency Response                            │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                Backend (Node.js/Express)                │
│          - User Authentication (JWT)                     │
│          - API Routes                                    │
│          - MongoDB Integration                          │
│          - WebSocket (Socket.io)                        │
└─────────────────────────────────────────────────────────┘
         ↓                           ↓
    ┌─────────────┐         ┌──────────────────┐
    │  MongoDB    │         │ AI/ML Service    │
    │  Database   │         │   (Flask/Python) │
    │             │         │                  │
    │ - Users     │         │ - Disease Pred.  │
    │ - Records   │         │ - Image Analysis │
    │ - Metrics   │         │ - NLP Assistant  │
    └─────────────┘         └──────────────────┘
```

## 🔐 Security Setup

### JWT Configuration
- Update `JWT_SECRET` in `.env` files
- Set `JWT_EXPIRE` appropriately (default: 7 days)

### Database
- Enable MongoDB authentication
- Use strong passwords
- Setup firewall rules

### HTTPS
- Use reverse proxy (Nginx) with SSL
- Obtain SSL certificates (Let's Encrypt)

### Environment Variables
- Never commit `.env` files to version control
- Use `.env.example` templates
- Rotate secrets regularly

## 📱 Features Configuration

### Telemedicine
- Configure WebRTC settings in frontend
- Setup TURN/STUN servers for NAT traversal
- Configure media constraints

### Notifications
- Setup email service (Nodemailer)
- Configure SMS service (Twilio, etc.)
- Setup push notifications

### File Upload
- Configure Cloudinary or AWS S3
- Set file size limits
- Setup virus scanning

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

### API Tests
```bash
# Using curl or Postman
curl http://localhost:5000/api/health
```

## 📈 Monitoring

### Logging
- Backend logs to console/file
- Frontend logs to browser console
- Python logs to console

### Health Checks
```bash
# Frontend
http://localhost:3000

# Backend
http://localhost:5000/api/health

# AI/ML
http://localhost:5001/api/health
```

## 🚨 Troubleshooting

### MongoDB Connection
```bash
# Check if MongoDB is running
mongosh --version

# Start MongoDB service
# Windows: net start MongoDB
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Port Conflicts
```bash
# Check if ports are in use
# Windows:
netstat -ano | findstr :5000
# macOS/Linux:
lsof -i :5000
```

### CORS Issues
- Update `FRONTEND_URL` in backend `.env`
- Check CORS configuration in Express

### AI/ML Service Not Responding
- Ensure Python dependencies are installed
- Check if Flask app is running
- Verify `BACKEND_URL` configuration

## 📚 Documentation

- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)
- [AI/ML README](./ai-ml/README.md)

## 🔄 Deployment

### AWS Deployment
```bash
# Use Elastic Beanstalk or EC2
# Configure RDS for MongoDB Atlas
# Use CloudFront for CDN
```

### Google Cloud Deployment
```bash
# Use Cloud Run for serverless
# Cloud Storage for files
# Cloud SQL for database
```

### Azure Deployment
```bash
# Use App Service
# Azure Cosmos DB
# Azure CDN
```

## 📞 Support

For issues and questions:
1. Check the troubleshooting section
2. Review error logs
3. Open an issue on GitHub
4. Contact support team

## 📄 License

MIT License - See LICENSE file

---

**Built with ❤️ for better healthcare**
