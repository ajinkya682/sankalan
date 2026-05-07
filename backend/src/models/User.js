import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    mobile: { type: String, required: true, unique: true, trim: true },
    role: { type: String, enum: ['admin', 'worker'], required: true },
    passwordHash: { type: String, default: '' },
    centerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Center', default: null },
    assignedCenterIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Center' }],
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

userSchema.methods.comparePassword = function comparePassword(password) {
  return bcrypt.compare(password, this.passwordHash || '');
};

userSchema.statics.hashPassword = function hashPassword(password) {
  return bcrypt.hash(password, 10);
};

export const User = mongoose.model('User', userSchema);
