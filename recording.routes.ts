import { Router } from 'express';
import { recordingController } from '../controllers/recording.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// All routes require authentication
router.use(authMiddleware);

router.get('/', recordingController.getUserRecordings);
router.get('/:id', recordingController.getRecordingById);
router.post('/', recordingController.createRecording);
router.delete('/:id', recordingController.deleteRecording);

// Leaderboard
router.get('/leaderboard/:songId', recordingController.getSongLeaderboard);

export default router;
