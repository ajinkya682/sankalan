import mongoose from 'mongoose';

const centerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    village: { type: String, required: true, trim: true },
    block: { type: String, required: true, trim: true },
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', default: null }
  },
  { timestamps: true }
);

export const Center = mongoose.model('Center', centerSchema);
