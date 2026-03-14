import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Zap, AlertCircle } from 'react-icons/fa';

interface ImageAnalysisResult {
  probability: number;
  confidence: number;
  regions: Array<{ x: number; y: number; intensity: number }>;
  explanation: string;
}

export const MedicalImageAnalysis: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ImageAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageUpload = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setImageLoaded(true);
      setAnalysisResult({
        probability: 78,
        confidence: 91,
        regions: [
          { x: 250, y: 180, intensity: 0.8 },
          { x: 320, y: 220, intensity: 0.6 },
        ],
        explanation:
          'AI analysis detected potential abnormalities in the specified regions. Confidence level is high based on training data.',
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <h2 className="text-3xl font-bold text-white mb-6">Medical Image Analysis</h2>

      {!imageLoaded ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-12 rounded-lg text-center border-2 border-dashed border-primary-500/50"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-6"
          >
            <Upload className="text-6xl text-primary-400 mx-auto" />
          </motion.div>

          <h3 className="text-2xl font-bold text-white mb-2">Upload Medical Image</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Upload X-rays, MRI scans, CT scans, or other medical images for AI-powered analysis
          </p>

          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleImageUpload}
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              <Zap size={20} />
              Upload Image
            </motion.button>
          </div>

          <p className="text-gray-500 text-sm mt-6">
            Supported formats: JPG, PNG, DICOM | Max size: 50 MB
          </p>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          {/* Image Preview and Heatmap */}
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="glass p-6 rounded-lg"
          >
            <h3 className="text-lg font-bold text-white mb-4">Uploaded Image & Analysis</h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Original Image */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-black/50 rounded-lg overflow-hidden relative aspect-square flex items-center justify-center"
              >
                <motion.div
                  animate={{
                    opacity: isAnalyzing ? [0.5, 1, 0.5] : 1,
                  }}
                  className="text-center"
                >
                  <div className="text-6xl mb-4">🖼️</div>
                  <p className="text-gray-400">X-Ray Image</p>
                  {isAnalyzing && (
                    <motion.p
                      animate={{ opacity: [0.5, 1] }}
                      className="text-primary-400 text-sm mt-2"
                    >
                      Analyzing...
                    </motion.p>
                  )}
                </motion.div>
              </motion.div>

              {/* Heatmap */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-blue-600 via-purple-600 to-red-600 rounded-lg overflow-hidden relative aspect-square flex items-center justify-center"
              >
                {analysisResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {/* Anomaly Heatmap Visualization */}
                    {analysisResult.regions.map((region, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.2 }}
                        className="absolute w-16 h-16 rounded-full border-4 border-yellow-400"
                        style={{
                          left: `${region.x}px`,
                          top: `${region.y}px`,
                          boxShadow: `0 0 ${10 + region.intensity * 20}px rgba(255, 193, 7, ${region.intensity})`,
                        }}
                      />
                    ))}
                  </motion.div>
                )}
                <p className="absolute bottom-4 left-4 text-white font-semibold text-sm">AI Anomaly Heatmap</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Analysis Results */}
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-8 rounded-lg"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Analysis Results</h3>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: 'Abnormality Probability', value: `${analysisResult.probability}%`, color: 'text-red-400' },
                  { label: 'AI Confidence', value: `${analysisResult.confidence}%`, color: 'text-green-400' },
                  { label: 'Regions Found', value: '2', color: 'text-yellow-400' },
                  { label: 'Analysis Time', value: '2.3s', color: 'text-primary-400' },
                ].map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/5 p-4 rounded-lg text-center"
                  >
                    <p className="text-gray-400 text-sm mb-2">{metric.label}</p>
                    <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Alert */}
              <div className="bg-yellow-600/20 border-l-4 border-yellow-500 p-4 rounded-lg mb-8 flex gap-4">
                <AlertCircle className="text-yellow-400 text-2xl flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-yellow-300 mb-1">Important Notice</h4>
                  <p className="text-gray-300 text-sm">
                    This AI analysis is for informational purposes only and should not replace professional medical
                    diagnosis. Please consult with a qualified radiologist for confirmation.
                  </p>
                </div>
              </div>

              {/* Detailed Explanation */}
              <div className="bg-white/5 p-6 rounded-lg">
                <h4 className="font-bold text-white mb-3">AI Interpretation</h4>
                <p className="text-gray-300">{analysisResult.explanation}</p>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg font-semibold transition-colors"
                  >
                    Share with Doctor
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="bg-secondary-600 hover:bg-secondary-700 text-white py-2 rounded-lg font-semibold transition-colors"
                  >
                    Download Report
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};
