import { Router } from 'express';
import {
  dashboardSummary,
  exportReportsExcel,
  exportReportsPdf,
  listReports,
  submitReport
} from '../controllers/reportController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.post('/', authenticate, authorize('worker', 'admin'), submitReport);
router.get('/', authenticate, authorize('admin'), listReports);
router.get('/dashboard-summary', authenticate, authorize('admin'), dashboardSummary);
router.get('/export/pdf', authenticate, authorize('admin'), exportReportsPdf);
router.get('/export/excel', authenticate, authorize('admin'), exportReportsExcel);

export default router;
