import { Router } from 'express';
import { createAdmin, createWorker, deleteUser, listUsers, updateWorker } from '../controllers/userController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, authorize('admin'), listUsers);
router.post('/workers', authenticate, authorize('admin'), createWorker);
router.put('/workers/:id', authenticate, authorize('admin'), updateWorker);
router.post('/admins', authenticate, authorize('admin'), createAdmin);
router.delete('/:id', authenticate, authorize('admin'), deleteUser);

export default router;
