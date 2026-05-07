import { Router } from 'express';
import { createGroup, deleteGroup, listGroups, updateGroup } from '../controllers/groupController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, authorize('admin'), listGroups);
router.post('/', authenticate, authorize('admin'), createGroup);
router.put('/:id', authenticate, authorize('admin'), updateGroup);
router.delete('/:id', authenticate, authorize('admin'), deleteGroup);

export default router;
