import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { logger } from '../config/logger';

class SongController {
  async getAllSongs(req: Request, res: Response) {
    try {
      const { page = 1, limit = 20, genre, language } = req.query;
      const skip = (Number(page) - 1) * Number(limit);

      const where: any = {};
      if (genre) where.genre = genre;
      if (language) where.language = language;

      const [songs, total] = await Promise.all([
        prisma.song.findMany({
          where,
          skip,
          take: Number(limit),
          orderBy: { createdAt: 'desc' }
        }),
        prisma.song.count({ where })
      ]);

      res.json({
        songs,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit))
        }
      });
    } catch (error: any) {
      logger.error('Get songs error:', error);
      res.status(500).json({ error: 'Failed to get songs' });
    }
  }

  async getSongById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const song = await prisma.song.findUnique({
        where: { id }
      });

      if (!song) {
        return res.status(404).json({ error: 'Song not found' });
      }

      res.json({ song });
    } catch (error: any) {
      logger.error('Get song error:', error);
      res.status(500).json({ error: 'Failed to get song' });
    }
  }

  async searchSongs(req: Request, res: Response) {
    try {
      const { q } = req.query;

      if (!q) {
        return res.status(400).json({ error: 'Search query required' });
      }

      const songs = await prisma.song.findMany({
        where: {
          OR: [
            { title: { contains: String(q), mode: 'insensitive' } },
            { artist: { contains: String(q), mode: 'insensitive' } }
          ]
        },
        take: 20
      });

      res.json({ songs });
    } catch (error: any) {
      logger.error('Search songs error:', error);
      res.status(500).json({ error: 'Failed to search songs' });
    }
  }

  async createSong(req: Request, res: Response) {
    try {
      const songData = req.body;

      const song = await prisma.song.create({
        data: songData
      });

      res.status(201).json({ song });
    } catch (error: any) {
      logger.error('Create song error:', error);
      res.status(500).json({ error: 'Failed to create song' });
    }
  }

  async updateSong(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const song = await prisma.song.update({
        where: { id },
        data: updateData
      });

      res.json({ song });
    } catch (error: any) {
      logger.error('Update song error:', error);
      res.status(500).json({ error: 'Failed to update song' });
    }
  }

  async deleteSong(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.song.delete({
        where: { id }
      });

      res.json({ message: 'Song deleted successfully' });
    } catch (error: any) {
      logger.error('Delete song error:', error);
      res.status(500).json({ error: 'Failed to delete song' });
    }
  }

  async toggleFavorite(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user!.id;

      const existing = await prisma.favorite.findUnique({
        where: {
          userId_songId: { userId, songId: id }
        }
      });

      if (existing) {
        await prisma.favorite.delete({
          where: { id: existing.id }
        });
        res.json({ message: 'Removed from favorites', isFavorite: false });
      } else {
        await prisma.favorite.create({
          data: { userId, songId: id }
        });
        res.json({ message: 'Added to favorites', isFavorite: true });
      }
    } catch (error: any) {
      logger.error('Toggle favorite error:', error);
      res.status(500).json({ error: 'Failed to toggle favorite' });
    }
  }

  async getUserFavorites(req: Request, res: Response) {
    try {
      const userId = req.user!.id;

      const favorites = await prisma.favorite.findMany({
        where: { userId },
        include: { song: true },
        orderBy: { createdAt: 'desc' }
      });

      res.json({ favorites });
    } catch (error: any) {
      logger.error('Get favorites error:', error);
      res.status(500).json({ error: 'Failed to get favorites' });
    }
  }
}

export const songController = new SongController();
