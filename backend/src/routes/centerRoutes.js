import { Router } from 'express';
import { createCenter, deleteCenter, listCenters, updateCenter } from '../controllers/centerController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, listCenters);
router.post('/', authenticate, authorize('admin'), createCenter);
router.put('/:id', authenticate, authorize('admin'), updateCenter);
router.delete('/:id', authenticate, authorize('admin'), deleteCenter);

export default router;
