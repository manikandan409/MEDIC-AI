# Healthcare Platform Backend

Node.js + Express API for the Healthcare Platform.

## Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (RBAC)
- Secure password hashing with bcryptjs
- User registration and login

### Core APIs

#### User Management
- User registration and login
- Profile management
- Role assignment

#### Appointment System
- Book appointments with doctors
- View available slots
- Reschedule/cancel appointments
- Real-time appointment status

#### Doctor Management
- Doctor profiles and qualifications
- Specialization filtering
- Availability management
- Rating and reviews

#### Patient Management
- Patient registration and profile
- Medical history tracking
- Allergy records
- Vaccination records

#### Health Metrics
- Record health metrics (heart rate, BP, glucose, etc.)
- Retrieve metric history
- Trend analysis

#### Medical Records
- Secure file uploads
- Document categorization
- Access control

#### Disease Prediction
- AI-powered disease risk assessment
- Risk scoring and confidence levels
- Symptom analysis
- Personalized recommendations

#### Medical Image Analysis
- Image upload and processing
- AI anomaly detection
- Detailed analysis reports

#### Telemedicine
- WebRTC video call setup
- Chat messaging via Socket.io
- Real-time notifications

### Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT
- **Real-time Communication**: Socket.io
- **File Upload**: Multer
- **Image Hosting**: Cloudinary
- **Email**: Nodemailer
- **Security**: Helmet, CORS, bcryptjs
- **Validation**: Express Validator

## API Endpoints

### Authentication
```
POST   /api/auth/register       - Register new user
POST   /api/auth/login          - User login
POST   /api/auth/refresh        - Refresh JWT token
POST   /api/auth/logout         - User logout
```

### Appointments
```
GET    /api/appointments        - List user appointments
POST   /api/appointments        - Book new appointment
PUT    /api/appointments/:id    - Update appointment
DELETE /api/appointments/:id    - Cancel appointment
GET    /api/appointments/:id    - Get appointment details
```

### Doctors
```
GET    /api/doctors             - List all doctors
GET    /api/doctors/:id         - Get doctor details
GET    /api/doctors/:id/slots   - Get available slots
POST   /api/doctors/:id/review  - Submit doctor review
```

### Patient
```
GET    /api/patients/me         - Get current patient profile
PUT    /api/patients/me         - Update patient profile
GET    /api/patients/me/records - Get patient medical records
POST   /api/patients/me/metrics - Record health metric
```

### Health Metrics
```
POST   /api/health-metrics      - Record new metric
GET    /api/health-metrics      - Retrieve metrics
GET    /api/health-metrics/:type - Filter by metric type
```

### Medical Records
```
GET    /api/medical-records     - Get all records
POST   /api/medical-records/upload - Upload new record
GET    /api/medical-records/:id - Get record details
DELETE /api/medical-records/:id - Delete record
```

### Disease Prediction
```
POST   /api/predict/disease     - Get disease prediction
GET    /api/predictions         - Get prediction history
GET    /api/predictions/:id     - Get prediction details
```

### Medical Image Analysis
```
POST   /api/image-analysis      - Analyze medical image
GET    /api/image-analysis/:id  - Get analysis result
```

## Database Models

- **User**: User accounts with roles
- **Appointment**: Appointment scheduling
- **Doctor**: Doctor profiles and qualifications
- **HealthMetric**: User health data
- **MedicalRecord**: Patient documents
- **DiseasePrediction**: AI prediction results
- **MedicalImageAnalysis**: Image analysis results

## Environment Variables

Create a `.env` file:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/healthcare
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
AI_API_URL=http://localhost:5001
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASSWORD=your_password
```

## Getting Started

```bash
# Install dependencies
npm install

# Development
npm run dev

# Build
npm build

# Production
npm start

# Lint
npm run lint
```

## Security Features

- CORS with configurable origin
- Helmet.js for HTTP headers
- JWT token authentication
- Password hashing with bcryptjs
- Input validation with express-validator
- Rate limiting
- HTTPS ready
- HIPAA-compliant data handling

## Error Handling

Centralized error handling with proper HTTP status codes and error messages.

## Logging

Structured logging for debugging and monitoring.

---

Built with ❤️ for healthcare
