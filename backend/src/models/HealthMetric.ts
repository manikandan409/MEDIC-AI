import mongoose, { Schema, Document } from 'mongoose';

export interface IHealthMetric extends Document {
  patientId: string;
  metricType: string;
  value: number;
  unit: string;
  timestamp: Date;
  notes?: string;
}

const healthMetricSchema = new Schema<IHealthMetric>(
  {
    patientId: { type: String, required: true },
    metricType: { type: String, required: true },
    value: { type: Number, required: true },
    unit: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    notes: { type: String },
  },
  { timestamps: true }
);

export const HealthMetric = mongoose.model<IHealthMetric>('HealthMetric', healthMetricSchema);
