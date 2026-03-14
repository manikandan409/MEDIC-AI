import mongoose, { Schema, Document } from 'mongoose';

export interface IMedicalImageAnalysis extends Document {
  patientId: string;
  imageUrl: string;
  analysisType: string;
  findings: {
    probability: number;
    confidence: number;
    anomalies: Array<{
      region: string;
      severity: 'low' | 'medium' | 'high';
      description: string;
    }>;
  };
  explanation: string;
  recommendations: string[];
  createdAt: Date;
}

const medicalImageAnalysisSchema = new Schema<IMedicalImageAnalysis>(
  {
    patientId: { type: String, required: true },
    imageUrl: { type: String, required: true },
    analysisType: { type: String, required: true },
    findings: {
      probability: { type: Number, required: true },
      confidence: { type: Number, required: true },
      anomalies: [
        {
          region: String,
          severity: { type: String, enum: ['low', 'medium', 'high'] },
          description: String,
        },
      ],
    },
    explanation: { type: String, required: true },
    recommendations: [String],
  },
  { timestamps: true }
);

export const MedicalImageAnalysis = mongoose.model<IMedicalImageAnalysis>(
  'MedicalImageAnalysis',
  medicalImageAnalysisSchema
);
