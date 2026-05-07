import { Router } from 'express';
import { adminLogin, me, requestWorkerOtp, verifyWorkerOtp } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.post('/worker/request-otp', requestWorkerOtp);
router.post('/worker/verify-otp', verifyWorkerOtp);
router.post('/admin/login', adminLogin);
router.get('/me', authenticate, me);

export default router;
