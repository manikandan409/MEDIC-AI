import mongoose, { Schema, Document } from 'mongoose';

export interface IMedicalRecord extends Document {
  patientId: string;
  title: string;
  type: 'lab_report' | 'imaging' | 'prescription' | 'vaccination' | 'allergy' | 'other';
  fileUrl: string;
  fileSize: number;
  uploadedDate: Date;
  description?: string;
  createdAt: Date;
}

const medicalRecordSchema = new Schema<IMedicalRecord>(
  {
    patientId: { type: String, required: true },
    title: { type: String, required: true },
    type: {
      type: String,
      enum: ['lab_report', 'imaging', 'prescription', 'vaccination', 'allergy', 'other'],
      required: true,
    },
    fileUrl: { type: String, required: true },
    fileSize: { type: Number, required: true },
    uploadedDate: { type: Date, default: Date.now },
    description: { type: String },
  },
  { timestamps: true }
);

export const MedicalRecord = mongoose.model<IMedicalRecord>('MedicalRecord', medicalRecordSchema);
