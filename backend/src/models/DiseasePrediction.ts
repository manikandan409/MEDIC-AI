import mongoose, { Schema, Document } from 'mongoose';

export interface IDiseasePrediction extends Document {
  patientId: string;
  disease: string;
  riskScore: number;
  confidence: number;
  symptoms: string[];
  explanation: string;
  recommendations: string[];
  createdAt: Date;
}

const diseasePredictionSchema = new Schema<IDiseasePrediction>(
  {
    patientId: { type: String, required: true },
    disease: { type: String, required: true },
    riskScore: { type: Number, required: true, min: 0, max: 100 },
    confidence: { type: Number, required: true, min: 0, max: 100 },
    symptoms: [{ type: String }],
    explanation: { type: String, required: true },
    recommendations: [{ type: String }],
  },
  { timestamps: true }
);

export const DiseasePrediction = mongoose.model<IDiseasePrediction>(
  'DiseasePrediction',
  diseasePredictionSchema
);
