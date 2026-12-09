import { Router } from 'express';
import { askAi } from '../controllers/aiController.js';
import requireAuth from '../middleware/requireAuth.js';

const router = Router();

router.use(requireAuth);
router.post('/ask', askAi);

export default router;