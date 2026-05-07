import { Router } from 'express';
import authRoutes from './authRoutes.js';
import centerRoutes from './centerRoutes.js';
import groupRoutes from './groupRoutes.js';
import userRoutes from './userRoutes.js';
import reportRoutes from './reportRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/centers', centerRoutes);
router.use('/groups', groupRoutes);
router.use('/users', userRoutes);
router.use('/reports', reportRoutes);

export default router;
