import { Router } from 'express';
import { songController } from '../controllers/song.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.get('/', songController.getAllSongs);
router.get('/:id', songController.getSongById);
router.get('/search', songController.searchSongs);

// Protected routes
router.post('/', authMiddleware, songController.createSong);
router.put('/:id', authMiddleware, songController.updateSong);
router.delete('/:id', authMiddleware, songController.deleteSong);

// Favorites
router.post('/:id/favorite', authMiddleware, songController.toggleFavorite);
router.get('/favorites/me', authMiddleware, songController.getUserFavorites);

export default router;
