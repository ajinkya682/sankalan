import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { adminSchema, validate, workerSchema } from '../utils/validators.js';

export async function listUsers(_req, res) {
  const users = await User.find().populate('centerId assignedCenterIds').sort({ role: 1, name: 1 });
  return res.json({ users });
}

export async function createWorker(req, res) {
  const payload = validate(workerSchema, req.body);

  const user = await User.create({
    name: payload.name,
    mobile: payload.mobile,
    role: 'worker',
    centerId: payload.centerId ? new mongoose.Types.ObjectId(payload.centerId) : null,
    assignedCenterIds: payload.assignedCenterIds.map((id) => new mongoose.Types.ObjectId(id))
  });

  const saved = await User.findById(user._id).populate('centerId assignedCenterIds');
  return res.status(201).json({ user: saved });
}

export async function updateWorker(req, res) {
  const payload = validate(workerSchema, req.body);

  const user = await User.findByIdAndUpdate(
    req.params.id,
    {
      name: payload.name,
      mobile: payload.mobile,
      centerId: payload.centerId ? new mongoose.Types.ObjectId(payload.centerId) : null,
      assignedCenterIds: payload.assignedCenterIds.map((id) => new mongoose.Types.ObjectId(id))
    },
    { new: true, runValidators: true }
  ).populate('centerId assignedCenterIds');

  if (!user) {
    return res.status(404).json({ message: 'Worker not found' });
  }

  return res.json({ user });
}

export async function createAdmin(req, res) {
  const payload = validate(adminSchema, req.body);
  const passwordHash = await User.hashPassword(payload.password);

  const user = await User.create({
    name: payload.name,
    mobile: payload.mobile,
    role: 'admin',
    passwordHash
  });

  return res.status(201).json({
    user: {
      id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role
    }
  });
}

export async function deleteUser(req, res) {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.json({ message: 'User deleted successfully' });
}
