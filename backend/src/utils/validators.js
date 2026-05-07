import { z } from 'zod';

const ageBucket = z.object({
  girls: z.coerce.number().int().min(0),
  boys: z.coerce.number().int().min(0)
});

export const workerOtpRequestSchema = z.object({
  mobile: z.string().min(10).max(15),
  name: z.string().min(2).max(80).optional()
});

export const workerOtpVerifySchema = z.object({
  mobile: z.string().min(10).max(15),
  otp: z.string().min(4).max(10)
});

export const adminLoginSchema = z.object({
  mobile: z.string().min(10).max(15),
  password: z.string().min(6)
});

export const centerSchema = z.object({
  name: z.string().min(2),
  village: z.string().min(2),
  block: z.string().min(2),
  groupId: z.string().optional().nullable()
});

export const groupSchema = z.object({
  name: z.string().min(2),
  village: z.string().optional().default(''),
  block: z.string().optional().default(''),
  description: z.string().optional().default('')
});

export const workerSchema = z.object({
  name: z.string().min(2),
  mobile: z.string().min(10).max(15),
  centerId: z.string().optional().nullable(),
  assignedCenterIds: z.array(z.string()).optional().default([])
});

export const adminSchema = z.object({
  name: z.string().min(2),
  mobile: z.string().min(10).max(15),
  password: z.string().min(6)
});

export const reportSchema = z.object({
  centerId: z.string().min(1),
  month: z.coerce.number().int().min(1).max(12),
  year: z.coerce.number().int().min(2024),
  data: z.object({
    age0To6Months: ageBucket,
    age7To12Months: ageBucket,
    age1To3Years: ageBucket,
    age3To5Years: ageBucket,
    age5To6Years: ageBucket,
    pregnantWomen: z.coerce.number().int().min(0),
    lactatingMothers: z.coerce.number().int().min(0)
  })
});

export function validate(schema, payload) {
  return schema.parse(payload);
}
