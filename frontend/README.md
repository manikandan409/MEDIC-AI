# MediCare AI Frontend

A modern, futuristic healthcare platform UI built with React, Tailwind CSS, and Framer Motion.

## Features

### 🎨 User Interface
- Animated glowing stars background
- Glassmorphism design elements
- Responsive layout (mobile, tablet, desktop)
- Dark/Light mode support
- Smooth page transitions
- Interactive components with hover effects

### 🏥 Healthcare Modules

1. **Health Dashboard**
   - Real-time health metrics (heart rate, blood pressure, glucose, oxygen)
   - Heart rate and blood pressure charts
   - Health trend visualization
   - Animated cards with status indicators

2. **AI Medical Assistant**
   - Chatbot interface
   - Real-time messaging
   - Symptom analysis capability
   - Medical information query support

3. **Disease Predictor**
   - Disease risk scoring
   - Risk visualization
   - Interactive disease selection
   - Risk trend tracking over time
   - Personalized recommendations

4. **Appointment Booking**
   - Doctor discovery
   - Consultation type selection (video/chat)
   - Real-time availability
   - Rating and review system
   - Appointment confirmation

5. **Telemedicine Console**
   - Video call interface
   - Microphone and camera controls
   - Chat integration
   - Document sharing
   - Prescription download

6. **Emergency Response**
   - One-click SOS button
   - Nearby hospital locator
   - Hospital details and availability
   - Emergency contact system

7. **Patient Records**
   - Medical document management
   - Upload and download functionality
   - Record categorization
   - Storage tracking

8. **Medical Image Analysis**
   - AI-powered image diagnosis
   - Anomaly detection heatmap
   - Confidence scoring
   - Detailed explanations

## Architecture

### Components
- `AnimatedStarsBackground` - Canvas-based animated background
- `Navbar` - Responsive navigation bar
- `HeaderAnimation` - Animated header with icons
- `HealthDashboard` - Health metrics and charts
- `AIMedicalAssistant` - Chat interface
- `DiseasePredictor` - Disease risk analysis
- `AppointmentBooking` - Doctor appointment system
- `TelemedicineConsultation` - Video call interface
- `EmergencyResponse` - Emergency features
- `PatientRecordManagement` - Document management
- `MedicalImageAnalysis` - Image diagnosis

### Styling
- Tailwind CSS for utility-based styling
- Framer Motion for animations
- Custom CSS animations for stars and health waves
- Responsive design with mobile-first approach

## Dependencies

- React 18.2+
- Framer Motion 10.16+
- Tailwind CSS 3.3+
- Recharts 2.10+ (data visualization)
- React Icons 4.11+ (icon library)
- Axios (HTTP client)
- Socket.io Client (real-time updates)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Create a `.env.local` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:5000
```

## Animations Included

- **Floating Stars**: Canvas-rendered animated background
- **Pulse Heartbeat**: Header icon animation
- **Health Wave**: Animated gradient wave
- **Glassmorphism**: Transparent UI cards with blur effects
- **Smooth Transitions**: Page and component animations
- **Hover Effects**: Interactive element animations
- **Skeleton Loaders**: Loading state animations

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized animations for 60 FPS
- Lazy loading for images
- Code splitting for routes
- Minified CSS and JS

## Accessibility

- Semantic HTML
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast mode support
- Screen reader friendly content

---

Built with ❤️ for better healthcare
