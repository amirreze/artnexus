import mongoose, { Document, Schema } from 'mongoose';

export interface IApplication extends Document {
  artistName: string;
  email: string;
  portfolioUrl: string;
  specialty: string;
  status: 'Pending' | 'Reviewed' | 'Accepted' | 'Rejected';
  notes?: string;
  score?: number;
  reviewedBy?: mongoose.Types.ObjectId;
  reviewedAt?: Date;
  createdAt: Date;
}

const ApplicationSchema: Schema = new Schema({
  artistName: { type: String, required: [true, 'Artist name is required'] },
  email: { type: String, required: [true, 'Email is required'] },
  portfolioUrl: { type: String, required: [true, 'Portfolio link is required'] },
  specialty: { type: String, required: true },
  status: {
    type: String,
    enum: ['Pending', 'Reviewed', 'Accepted', 'Rejected'],
    default: 'Pending'
  },
  notes: { type: String, default: '' },
  score: { type: Number },
  reviewedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: { type: Date }
}, {
  timestamps: true
});

export default mongoose.model<IApplication>('Application', ApplicationSchema);