import mongoose from 'mongoose';
import { Center } from '../models/Center.js';
import { centerSchema, validate } from '../utils/validators.js';

export async function listCenters(_req, res) {
  const centers = await Center.find().populate('groupId').sort({ block: 1, village: 1, name: 1 });
  return res.json({ centers });
}

export async function createCenter(req, res) {
  const payload = validate(centerSchema, req.body);
  const center = await Center.create({
    ...payload,
    groupId: payload.groupId ? new mongoose.Types.ObjectId(payload.groupId) : null
  });
  return res.status(201).json({ center });
}

export async function updateCenter(req, res) {
  const payload = validate(centerSchema, req.body);
  const center = await Center.findByIdAndUpdate(
    req.params.id,
    {
      ...payload,
      groupId: payload.groupId ? new mongoose.Types.ObjectId(payload.groupId) : null
    },
    { new: true, runValidators: true }
  ).populate('groupId');

  if (!center) {
    return res.status(404).json({ message: 'Center not found' });
  }

  return res.json({ center });
}

export async function deleteCenter(req, res) {
  const center = await Center.findByIdAndDelete(req.params.id);
  if (!center) {
    return res.status(404).json({ message: 'Center not found' });
  }
  return res.json({ message: 'Center deleted successfully' });
}
