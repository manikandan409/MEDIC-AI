import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

// Enhanced animated stars background with shine effects
const AnimatedStarsWithShine: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    interface Star {
      x: number;
      y: number;
      radius: number;
      opacity: number;
      vx: number;
      vy: number;
      twinklePhase: number;
      twinkleSpeed: number;
      pulsePhase: number;
    }

    const stars: Star[] = [];

    // Create stars with twinkling properties
    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        opacity: Math.random() * 0.7 + 0.3,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.05 + 0.02,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    let shineX = 0;
    let shineY = canvas.height / 2;
    let shineVX = 2;
    let shineVY = 0.5;

    const animate = () => {
      // Dark gradient background with slight glow
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0a0e27');
      gradient.addColorStop(0.5, '#1a1a3e');
      gradient.addColorStop(1, '#0f0f2e');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Moving aurora-like shine effect
      shineX += shineVX;
      shineY += shineVY;

      if (shineX < 0 || shineX > canvas.width) shineVX *= -1;
      if (shineY < 0 || shineY > canvas.height) shineVY *= -1;

      // Draw aurora effect
      const auroraGradient = ctx.createRadialGradient(shineX, shineY, 0, shineX, shineY, 400);
      auroraGradient.addColorStop(0, 'rgba(100, 200, 255, 0.15)');
      auroraGradient.addColorStop(0.5, 'rgba(100, 150, 255, 0.05)');
      auroraGradient.addColorStop(1, 'rgba(100, 200, 255, 0)');
      ctx.fillStyle = auroraGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stars with twinkling effect
      stars.forEach((star, index) => {
        // Update position
        star.x += star.vx;
        star.y += star.vy;

        // Wrap around screen
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;
        if (star.y < 0) star.y = canvas.height;
        if (star.y > canvas.height) star.y = 0;

        // Update twinkle phase
        star.twinklePhase += star.twinkleSpeed;
        star.pulsePhase += 0.03;

        // Calculate twinkle effect
        const twinkle = Math.sin(star.twinklePhase) * 0.3 + 0.7;
        const pulse = Math.sin(star.pulsePhase) * 0.2 + 0.8;
        const finalOpacity = star.opacity * twinkle * pulse;

        // Draw main star
        ctx.fillStyle = `rgba(100, 200, 255, ${finalOpacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Draw glow halo
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(100, 200, 255, ${finalOpacity * 0.8})`;
        ctx.fillStyle = `rgba(150, 220, 255, ${finalOpacity * 0.5})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Draw shine ray (4 points)
        ctx.strokeStyle = `rgba(200, 240, 255, ${finalOpacity * 0.6})`;
        ctx.lineWidth = 0.8;
        ctx.globalAlpha = finalOpacity * 0.4;
        const rayLength = star.radius * 3;

        // Horizontal ray
        ctx.beginPath();
        ctx.moveTo(star.x - rayLength, star.y);
        ctx.lineTo(star.x + rayLength, star.y);
        ctx.stroke();

        // Vertical ray
        ctx.beginPath();
        ctx.moveTo(star.x, star.y - rayLength);
        ctx.lineTo(star.x, star.y + rayLength);
        ctx.stroke();

        // Diagonal rays
        ctx.beginPath();
        ctx.moveTo(star.x - rayLength * 0.7, star.y - rayLength * 0.7);
        ctx.lineTo(star.x + rayLength * 0.7, star.y + rayLength * 0.7);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(star.x + rayLength * 0.7, star.y - rayLength * 0.7);
        ctx.lineTo(star.x - rayLength * 0.7, star.y + rayLength * 0.7);
        ctx.stroke();

        ctx.globalAlpha = 1;
      });

      // Draw moving shine particles
      for (let i = 0; i < 5; i++) {
        const particleX = shineX + Math.cos((Date.now() * 0.001 + i) * 0.5) * 100;
        const particleY = shineY + Math.sin((Date.now() * 0.001 + i) * 0.5) * 100;
        const particleGradient = ctx.createRadialGradient(
          particleX,
          particleY,
          0,
          particleX,
          particleY,
          50
        );
        particleGradient.addColorStop(0, 'rgba(150, 220, 255, 0.3)');
        particleGradient.addColorStop(1, 'rgba(150, 220, 255, 0)');
        ctx.fillStyle = particleGradient;
        ctx.fillRect(particleX - 50, particleY - 50, 100, 100);
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10"
    />
  );
};

export default function AppSimple() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const pages = [
    { id: 'dashboard', label: '💙 Health Dashboard', icon: '📊' },
    { id: 'assistant', label: '🤖 AI Medical Assistant', icon: '💬' },
    { id: 'disease', label: '⚕️ Disease Predictor', icon: '🔬' },
    { id: 'appointments', label: '📅 Book Appointments', icon: '🩺' },
    { id: 'telemedicine', label: '📹 Telemedicine', icon: '👨‍⚕️' },
    { id: 'emergency', label: '🚨 Emergency SOS', icon: '🆘' },
    { id: 'records', label: '📄 Medical Records', icon: '📋' },
    { id: 'imaging', label: '🖼️ Image Analysis', icon: '🔍' },
  ];

  const pageContent = {
    dashboard: {
      title: '💙 Health Dashboard',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-400/30 rounded-lg p-6 backdrop-blur">
              <p className="text-red-300 text-sm mb-2">Heart Rate</p>
              <p className="text-3xl font-bold text-red-400">72 bpm</p>
              <p className="text-xs text-red-200 mt-2">✓ Normal</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-400/30 rounded-lg p-6 backdrop-blur">
              <p className="text-blue-300 text-sm mb-2">Blood Pressure</p>
              <p className="text-3xl font-bold text-blue-400">120/80 mmHg</p>
              <p className="text-xs text-blue-200 mt-2">✓ Normal</p>
            </div>
            <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-400/30 rounded-lg p-6 backdrop-blur">
              <p className="text-green-300 text-sm mb-2">Blood Glucose</p>
              <p className="text-3xl font-bold text-green-400">95 mg/dL</p>
              <p className="text-xs text-green-200 mt-2">✓ Normal</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border border-cyan-400/30 rounded-lg p-6 backdrop-blur">
              <p className="text-cyan-300 text-sm mb-2">Oxygen Level</p>
              <p className="text-3xl font-bold text-cyan-400">98%</p>
              <p className="text-xs text-cyan-200 mt-2">✓ Normal</p>
            </div>
          </div>
        </div>
      ),
    },
    assistant: {
      title: '🤖 AI Medical Assistant',
      content: (
        <div className="space-y-4 max-w-2xl">
          <div className="bg-slate-700/40 border border-slate-600/50 rounded-lg p-4 backdrop-blur">
            <p className="text-sm text-slate-300">AI Assistant: How can I help you today? I can analyze your symptoms, provide health advice, or answer medical questions.</p>
          </div>
          <div className="bg-primary-600/40 border border-primary-400/50 rounded-lg p-4 backdrop-blur ml-auto max-w-xs">
            <p className="text-sm text-slate-100">I have a headache and fever</p>
          </div>
          <div className="bg-slate-700/40 border border-slate-600/50 rounded-lg p-4 backdrop-blur">
            <p className="text-sm text-slate-300">Based on your symptoms, it could be a viral infection. I recommend: rest, hydration, fever management. Please consult a doctor if symptoms persist.</p>
          </div>
        </div>
      ),
    },
    disease: {
      title: '⚕️ Disease Predictor',
      content: (
        <div className="space-y-6 max-w-2xl">
          <div className="space-y-3">
            <p className="text-slate-300 font-semibold">Select a disease to predict risk:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button className="bg-gradient-to-r from-red-600/30 to-red-700/20 hover:from-red-600/50 hover:to-red-700/40 border border-red-400/30 rounded-lg p-4 transition">
                <p className="font-semibold text-red-300">Diabetes</p>
                <p className="text-sm text-red-200 mt-1">Risk Level: Moderate</p>
              </button>
              <button className="bg-gradient-to-r from-blue-600/30 to-blue-700/20 hover:from-blue-600/50 hover:to-blue-700/40 border border-blue-400/30 rounded-lg p-4 transition">
                <p className="font-semibold text-blue-300">Heart Disease</p>
                <p className="text-sm text-blue-200 mt-1">Risk Level: Low</p>
              </button>
              <button className="bg-gradient-to-r from-orange-600/30 to-orange-700/20 hover:from-orange-600/50 hover:to-orange-700/40 border border-orange-400/30 rounded-lg p-4 transition">
                <p className="font-semibold text-orange-300">Hypertension</p>
                <p className="text-sm text-orange-200 mt-1">Risk Level: Low</p>
              </button>
              <button className="bg-gradient-to-r from-purple-600/30 to-purple-700/20 hover:from-purple-600/50 hover:to-purple-700/40 border border-purple-400/30 rounded-lg p-4 transition">
                <p className="font-semibold text-purple-300">Kidney Disease</p>
                <p className="text-sm text-purple-200 mt-1">Risk Level: Low</p>
              </button>
            </div>
          </div>
        </div>
      ),
    },
    appointments: {
      title: '📅 Book Appointments',
      content: (
        <div className="space-y-4 max-w-2xl">
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-6 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="text-4xl">👨‍⚕️</div>
              <div>
                <p className="font-semibold text-slate-100">Dr. Sarah Johnson</p>
                <p className="text-sm text-slate-400">Cardiologist • 15 years experience</p>
                <p className="text-sm text-primary-300 mt-2">Available: Today 2-5 PM, Tomorrow 10 AM - 1 PM</p>
                <button className="mt-3 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition">
                  Book Now
                </button>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-6 backdrop-blur">
            <div className="flex items-start gap-4">
              <div className="text-4xl">👩‍⚕️</div>
              <div>
                <p className="font-semibold text-slate-100">Dr. Emily Chen</p>
                <p className="text-sm text-slate-400">General Physician • 12 years experience</p>
                <p className="text-sm text-primary-300 mt-2">Available: Today 3-6 PM, Tomorrow 2 PM - 5 PM</p>
                <button className="mt-3 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    telemedicine: {
      title: '📹 Telemedicine Consultation',
      content: (
        <div className="space-y-4 max-w-2xl">
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-6 backdrop-blur">
            <div className="bg-black/50 rounded-lg p-8 text-center mb-4">
              <p className="text-slate-400">Camera Feed Placeholder</p>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 bg-green-600/30 hover:bg-green-600/50 border border-green-400/30 text-green-300 py-2 rounded-lg transition">
                ✓ Start Call
              </button>
              <button className="flex-1 bg-red-600/30 hover:bg-red-600/50 border border-red-400/30 text-red-300 py-2 rounded-lg transition">
                ✗ End Call
              </button>
            </div>
          </div>
        </div>
      ),
    },
    emergency: {
      title: '🚨 Emergency SOS',
      content: (
        <div className="space-y-4 max-w-2xl">
          <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-2xl font-bold py-8 rounded-lg transition transform hover:scale-105 animate-pulse">
            🆘 SOS - CALL AMBULANCE
          </button>
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-4 backdrop-blur">
            <p className="text-slate-300 font-semibold mb-3">Nearby Hospitals:</p>
            <div className="space-y-2">
              <p className="text-sm text-slate-300">🏥 City General Hospital - 2.3 km away - ⭐⭐⭐⭐⭐</p>
              <p className="text-sm text-slate-300">🏥 Medical Center Clinic - 5.1 km away - ⭐⭐⭐⭐</p>
              <p className="text-sm text-slate-300">🏥 Emergency Care Unit - 7.8 km away - ⭐⭐⭐⭐⭐</p>
            </div>
          </div>
        </div>
      ),
    },
    records: {
      title: '📄 Medical Records',
      content: (
        <div className="space-y-4 max-w-2xl">
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-100">Blood Test Report</p>
                <p className="text-sm text-slate-400">March 10, 2026</p>
              </div>
              <button className="text-primary-400 hover:text-primary-300">⬇️ Download</button>
            </div>
          </div>
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-100">X-Ray Image</p>
                <p className="text-sm text-slate-400">March 8, 2026</p>
              </div>
              <button className="text-primary-400 hover:text-primary-300">⬇️ Download</button>
            </div>
          </div>
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-slate-100">Prescription</p>
                <p className="text-sm text-slate-400">March 5, 2026</p>
              </div>
              <button className="text-primary-400 hover:text-primary-300">⬇️ Download</button>
            </div>
          </div>
        </div>
      ),
    },
    imaging: {
      title: '🖼️ Medical Image Analysis',
      content: (
        <div className="space-y-4 max-w-2xl">
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-lg p-6 backdrop-blur">
            <p className="text-slate-300 mb-4">Upload medical image for AI analysis:</p>
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center bg-slate-900/30 cursor-pointer hover:bg-slate-900/50 transition">
              <p className="text-4xl mb-2">📤</p>
              <p className="text-slate-300">Click or drag image here</p>
              <p className="text-sm text-slate-400 mt-2">Supports: JPG, PNG, DICOM</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-400/30 rounded-lg p-6 backdrop-blur">
            <p className="text-slate-300 font-semibold mb-2">Sample Analysis Result:</p>
            <p className="text-sm text-slate-300">Anomaly detected in upper left region with 87% confidence</p>
          </div>
        </div>
      ),
    },
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <AnimatedStarsWithShine />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-xl bg-slate-900/50 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏥</span>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                HealthCare AI
              </h1>
            </div>
            <div className="text-sm text-slate-400">AI-Powered Healthcare Platform</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Nav Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
            {pages.map((page) => (
              <motion.button
                key={page.id}
                onClick={() => setCurrentPage(page.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`py-3 px-2 rounded-lg text-xs font-semibold transition-all ${
                  currentPage === page.id
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50'
                    : 'bg-slate-800/40 text-slate-300 border border-slate-600/50 hover:border-slate-500'
                }`}
              >
                <div className="text-lg mb-1">{page.icon}</div>
                <div className="hidden sm:block">{page.label.split(' ')[0]}</div>
              </motion.button>
            ))}
          </div>

          {/* Page Content */}
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-xl p-8 backdrop-blur-xl min-h-96"
          >
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {pageContent[currentPage as keyof typeof pageContent]?.title}
            </h2>
            <div>
              {pageContent[currentPage as keyof typeof pageContent]?.content}
            </div>
          </motion.div>

          {/* Footer */}
          <div className="mt-8 text-center text-slate-400 text-sm">
            <p>🌟 AI-Powered Healthcare Ecosystem Platform 🌟</p>
            <p className="mt-2">Experience the future of healthcare with intelligent, responsive medical services</p>
          </div>
        </div>
      </div>
    </div>
  );
}
