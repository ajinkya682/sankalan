import { env } from '../config/env.js';
import { signToken } from '../lib/jwt.js';
import { User } from '../models/User.js';
import {
  adminLoginSchema,
  validate,
  workerOtpRequestSchema,
  workerOtpVerifySchema
} from '../utils/validators.js';

function authPayload(user) {
  return {
    token: signToken(user),
    user: {
      id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
      centerId: user.centerId,
      assignedCenterIds: user.assignedCenterIds || []
    }
  };
}

export async function requestWorkerOtp(req, res) {
  const payload = validate(workerOtpRequestSchema, req.body);

  let user = await User.findOne({ mobile: payload.mobile }).populate('centerId assignedCenterIds');

  if (!user) {
    user = await User.create({
      name: payload.name || 'Anganwadi Worker',
      mobile: payload.mobile,
      role: 'worker'
    });
    user = await User.findById(user._id).populate('centerId assignedCenterIds');
  }

  return res.json({
    message: 'Default OTP ready',
    mobile: payload.mobile,
    otp: env.defaultWorkerOtp
  });
}

export async function verifyWorkerOtp(req, res) {
  const payload = validate(workerOtpVerifySchema, req.body);

  if (payload.otp !== env.defaultWorkerOtp) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }

  const user = await User.findOne({ mobile: payload.mobile }).populate('centerId assignedCenterIds');

  if (!user || user.role !== 'worker') {
    return res.status(404).json({ message: 'Worker not found' });
  }

  return res.json(authPayload(user));
}

export async function adminLogin(req, res) {
  const payload = validate(adminLoginSchema, req.body);
  const user = await User.findOne({ mobile: payload.mobile }).populate('centerId assignedCenterIds');

  if (!user || user.role !== 'admin') {
    return res.status(401).json({ message: 'Invalid admin credentials' });
  }

  const ok = await user.comparePassword(payload.password);
  if (!ok) {
    return res.status(401).json({ message: 'Invalid admin credentials' });
  }

  return res.json(authPayload(user));
}

export async function me(req, res) {
  const user = await User.findById(req.user._id).populate('centerId assignedCenterIds');
  return res.json({
    user: {
      id: user._id,
      name: user.name,
      mobile: user.mobile,
      role: user.role,
      centerId: user.centerId,
      assignedCenterIds: user.assignedCenterIds || []
    }
  });
}
