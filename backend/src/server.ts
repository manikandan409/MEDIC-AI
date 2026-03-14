import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Server, Socket } from 'socket.io';
import http from 'http';
import mongoose from 'mongoose';

dotenv.config();

const app: Express = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Database Connection
const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthcare';
    await mongoose.connect(uri);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    message: 'Healthcare Platform API is running',
    timestamp: new Date().toISOString(),
  });
});

// User Routes
app.post('/api/auth/register', (req: Request, res: Response) => {
  res.json({
    message: 'User registration endpoint',
    data: req.body,
  });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  res.json({
    message: 'User login endpoint',
    token: 'jwt_token_here',
  });
});

// Appointment Routes
app.get('/api/appointments', (req: Request, res: Response) => {
  res.json({
    appointments: [],
    message: 'Appointments list',
  });
});

app.post('/api/appointments', (req: Request, res: Response) => {
  res.json({
    message: 'Appointment booked successfully',
    appointmentId: 'apt_' + Date.now(),
  });
});

// Doctor Routes
app.get('/api/doctors', (req: Request, res: Response) => {
  res.json({
    doctors: [],
    message: 'Doctors list',
  });
});

app.get('/api/doctors/:id', (req: Request, res: Response) => {
  res.json({
    doctor: {
      id: req.params.id,
      name: 'Dr. Sample',
      specialization: 'General Practice',
    },
  });
});

// Patient Routes
app.get('/api/patients/me', (req: Request, res: Response) => {
  res.json({
    patient: {
      id: 'pat_123',
      name: 'John Doe',
      email: 'john@example.com',
      medicalHistory: [],
    },
  });
});

app.put('/api/patients/me', (req: Request, res: Response) => {
  res.json({
    message: 'Patient profile updated',
    patient: req.body,
  });
});

// Health Metrics Routes
app.post('/api/health-metrics', (req: Request, res: Response) => {
  res.json({
    message: 'Health metric recorded',
    metric: req.body,
  });
});

app.get('/api/health-metrics', (req: Request, res: Response) => {
  res.json({
    metrics: [],
    message: 'Health metrics list',
  });
});

// Disease Prediction Routes
app.post('/api/predict/disease', (req: Request, res: Response) => {
  res.json({
    prediction: {
      disease: 'Sample Disease',
      riskScore: 45,
      confidence: 87,
    },
  });
});

// Medical Records Routes
app.get('/api/medical-records', (req: Request, res: Response) => {
  res.json({
    records: [],
    message: 'Medical records',
  });
});

app.post('/api/medical-records/upload', (req: Request, res: Response) => {
  res.json({
    message: 'Record uploaded successfully',
    recordId: 'rec_' + Date.now(),
  });
});

// Image Analysis Routes
app.post('/api/image-analysis', (req: Request, res: Response) => {
  res.json({
    analysis: {
      probability: 78,
      confidence: 91,
      explanation: 'Sample analysis result',
    },
  });
});

// Socket.io Events
io.on('connection', (socket: Socket) => {
  console.log(`✅ User connected: ${socket.id}`);

  socket.on('join-consultation', (data) => {
    socket.join(data.consultationId);
    socket.broadcast.emit('user-joined', { userId: socket.id, userName: data.userName });
  });

  socket.on('send-message', (data) => {
    io.to(data.room).emit('receive-message', {
      message: data.message,
      sender: data.sender,
      timestamp: new Date(),
    });
  });

  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.id}`);
  });
});

// Error Handling
app.use((err: any, req: Request, res: Response) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => {
      console.log(`🚀 Healthcare Platform API running on http://localhost:${PORT}`);
      console.log(`📡 WebSocket server ready on ws://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();

export { app, io };
