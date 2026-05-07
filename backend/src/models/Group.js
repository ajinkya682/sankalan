import mongoose from 'mongoose';

const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    village: { type: String, default: '', trim: true },
    block: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true }
  },
  { timestamps: true }
);

export const Group = mongoose.model('Group', groupSchema);
