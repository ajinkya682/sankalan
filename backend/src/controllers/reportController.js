import mongoose from 'mongoose';
import { Center } from '../models/Center.js';
import { Report } from '../models/Report.js';
import { User } from '../models/User.js';
import { buildReportsWorkbook } from '../utils/excel.js';
import { buildReportsPdf } from '../utils/pdf.js';
import { reportSchema, validate } from '../utils/validators.js';

function makeReportQuery(query) {
  const filters = {};

  if (query.centerId) {
    filters.centerId = new mongoose.Types.ObjectId(query.centerId);
  }

  if (query.month) {
    filters.month = Number(query.month);
  }

  if (query.year) {
    filters.year = Number(query.year);
  }

  return filters;
}

export async function submitReport(req, res) {
  const payload = validate(reportSchema, req.body);
  const center = await Center.findById(payload.centerId);

  if (!center) {
    return res.status(404).json({ message: 'Center not found' });
  }

  if (req.user.role === 'worker') {
    const allowed = [
      ...(req.user.centerId ? [String(req.user.centerId._id || req.user.centerId)] : []),
      ...((req.user.assignedCenterIds || []).map((item) => String(item._id || item)))
    ];

    if (!allowed.includes(payload.centerId)) {
      return res.status(403).json({ message: 'Worker not assigned to this center' });
    }
  }

  const report = await Report.findOneAndUpdate(
    { centerId: payload.centerId, month: payload.month, year: payload.year },
    {
      centerId: new mongoose.Types.ObjectId(payload.centerId),
      submittedBy: req.user._id,
      month: payload.month,
      year: payload.year,
      data: payload.data,
      submittedAt: new Date()
    },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
  ).populate('centerId submittedBy');

  return res.status(201).json({
    message: 'Report submitted successfully',
    report
  });
}

export async function listReports(req, res) {
  const page = Math.max(Number(req.query.page || 1), 1);
  const limit = Math.min(Math.max(Number(req.query.limit || 10), 1), 100);
  const filters = makeReportQuery(req.query);

  const [reports, total] = await Promise.all([
    Report.find(filters)
      .populate('centerId submittedBy')
      .sort({ year: -1, month: -1, submittedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Report.countDocuments(filters)
  ]);

  return res.json({
    reports,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  });
}

export async function dashboardSummary(_req, res) {
  const [totalReports, totalCenters, totalWorkers, latestReports] = await Promise.all([
    Report.countDocuments(),
    Center.countDocuments(),
    User.countDocuments({ role: 'worker' }),
    Report.find().populate('centerId submittedBy').sort({ submittedAt: -1 }).limit(5)
  ]);

  const trends = await Report.aggregate([
    {
      $group: {
        _id: { month: '$month', year: '$year' },
        reports: { $sum: 1 }
      }
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  return res.json({
    metrics: {
      totalReports,
      totalCenters,
      totalWorkers
    },
    latestReports,
    trends: trends.map((item) => ({
      label: `${item._id.month}/${item._id.year}`,
      reports: item.reports
    }))
  });
}

export async function exportReportsPdf(req, res) {
  const reports = await Report.find(makeReportQuery(req.query))
    .populate('centerId submittedBy')
    .sort({ year: -1, month: -1, submittedAt: -1 });

  const pdf = buildReportsPdf(reports);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="sankalan-reports.pdf"');
  pdf.pipe(res);
}

export async function exportReportsExcel(req, res) {
  const reports = await Report.find(makeReportQuery(req.query))
    .populate('centerId submittedBy')
    .sort({ year: -1, month: -1, submittedAt: -1 });

  const workbook = await buildReportsWorkbook(reports);
  res.setHeader(
    'Content-Type',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  );
  res.setHeader('Content-Disposition', 'attachment; filename="sankalan-reports.xlsx"');
  await workbook.xlsx.write(res);
  res.end();
}
