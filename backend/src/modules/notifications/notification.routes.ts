import { Router } from 'express';
import { authenticate } from '../../core/middleware/authenticate.middleware.js';
import {
  registerPushToken,
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from './notification.controller.js';

const router = Router();

router.use(authenticate);

router.post('/push-token', registerPushToken);
router.get('/', getNotifications);
router.patch('/read-all', markAllNotificationsRead);
router.patch('/:id/read', markNotificationRead);

export default router;
