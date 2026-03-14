import mongoose, { Schema, Document } from 'mongoose';

export interface IAppointment extends Document {
  patientId: string;
  doctorId: string;
  appointmentDate: Date;
  duration: number;
  consultationType: 'video' | 'chat' | 'in-person';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes: string;
  prescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const appointmentSchema = new Schema<IAppointment>(
  {
    patientId: { type: String, required: true },
    doctorId: { type: String, required: true },
    appointmentDate: { type: Date, required: true },
    duration: { type: Number, default: 30 },
    consultationType: {
      type: String,
      enum: ['video', 'chat', 'in-person'],
      default: 'video',
    },
    status: {
      type: String,
      enum: ['scheduled', 'completed', 'cancelled'],
      default: 'scheduled',
    },
    notes: { type: String },
    prescription: { type: String },
  },
  { timestamps: true }
);

export const Appointment = mongoose.model<IAppointment>('Appointment', appointmentSchema);
