import mongoose from 'mongoose';

const ageBucketSchema = new mongoose.Schema(
  {
    girls: { type: Number, min: 0, required: true, default: 0 },
    boys: { type: Number, min: 0, required: true, default: 0 }
  },
  { _id: false }
);

const reportSchema = new mongoose.Schema(
  {
    centerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Center', required: true },
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    month: { type: Number, required: true, min: 1, max: 12 },
    year: { type: Number, required: true, min: 2024 },
    data: {
      age0To6Months: { type: ageBucketSchema, required: true },
      age7To12Months: { type: ageBucketSchema, required: true },
      age1To3Years: { type: ageBucketSchema, required: true },
      age3To5Years: { type: ageBucketSchema, required: true },
      age5To6Years: { type: ageBucketSchema, required: true },
      pregnantWomen: { type: Number, min: 0, required: true, default: 0 },
      lactatingMothers: { type: Number, min: 0, required: true, default: 0 }
    },
    submittedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

reportSchema.index({ centerId: 1, month: 1, year: 1 }, { unique: true });

export const Report = mongoose.model('Report', reportSchema);
