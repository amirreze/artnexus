import mongoose, { Schema, Document } from 'mongoose';
import { UserRole } from '../types';

export interface IArtist extends Document {
  user: mongoose.Types.ObjectId;
  name: string;
  email: string;
  bio: string;
  artistStatement: string;
  portfolioLink?: string;
  nationality: string;
  birthYear?: number;
  representedSince: Date;
  status: 'active' | 'inactive' | 'prospect';
  tags: string[];
  totalExhibitions: number;
  notableWorks?: string[];
  socialMedia?: {
    instagram?: string;
    website?: string;
  };
}

const ArtistSchema = new Schema<IArtist>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: { type: String, required: true },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true 
  },
  bio: { type: String, required: true },
  artistStatement: { type: String, required: true },
  portfolioLink: String,
  nationality: { type: String, required: true },
  birthYear: Number,
  representedSince: { 
    type: Date, 
    default: Date.now 
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'prospect'],
    default: 'prospect'
  },
  tags: [{ type: String }],
  totalExhibitions: { type: Number, default: 0 },
  notableWorks: [String],
  socialMedia: {
    instagram: String,
    website: String
  }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for applications
ArtistSchema.virtual('applications', {
  ref: 'Application',
  localField: '_id',
  foreignField: 'artist'
});

export const Artist = mongoose.model<IArtist>('Artist', ArtistSchema);