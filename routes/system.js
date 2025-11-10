import { Router } from 'express';
import { getRoot, getHealth, getHello } from '../controllers/systemController.js';

const router = Router();

router.get('/health', getHealth);
router.get('/hello', getHello);

export { getRoot };
export default router;


