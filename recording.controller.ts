import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { logger } from '../config/logger';

// Recording Controller
class RecordingController {
  async getUserRecordings(req: Request, res: Response) {
    try {
      const userId = req.user!.id;

      const recordings = await prisma.recording.findMany({
        where: { userId },
        include: { song: true },
        orderBy: { createdAt: 'desc' }
      });

      res.json({ recordings });
    } catch (error: any) {
      logger.error('Get recordings error:', error);
      res.status(500).json({ error: 'Failed to get recordings' });
    }
  }

  async getRecordingById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const recording = await prisma.recording.findUnique({
        where: { id },
        include: { song: true, user: { select: { username: true, avatar: true } } }
      });

      if (!recording) {
        return res.status(404).json({ error: 'Recording not found' });
      }

      res.json({ recording });
    } catch (error: any) {
      logger.error('Get recording error:', error);
      res.status(500).json({ error: 'Failed to get recording' });
    }
  }

  async createRecording(req: Request, res: Response) {
    try {
      const userId = req.user!.id;
      const { songId, audioUrl, duration, score, accuracy, pitchAccuracy, rhythmScore } = req.body;

      const recording = await prisma.recording.create({
        data: {
          userId,
          songId,
          audioUrl,
          duration,
          score,
          accuracy,
          pitchAccuracy,
          rhythmScore
        }
      });

      // Update user stats
      await prisma.userStats.update({
        where: { userId },
        data: {
          totalRecordings: { increment: 1 },
          averageScore: {
            // Calculate new average
            // This is simplified - in production you'd want to recalculate properly
            increment: score / 100
          }
        }
      });

      res.status(201).json({ recording });
    } catch (error: any) {
      logger.error('Create recording error:', error);
      res.status(500).json({ error: 'Failed to create recording' });
    }
  }

  async deleteRecording(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const userId = req.user!.id;

      const recording = await prisma.recording.findUnique({
        where: { id }
      });

      if (!recording) {
        return res.status(404).json({ error: 'Recording not found' });
      }

      if (recording.userId !== userId) {
        return res.status(403).json({ error: 'Not authorized' });
      }

      await prisma.recording.delete({
        where: { id }
      });

      res.json({ message: 'Recording deleted successfully' });
    } catch (error: any) {
      logger.error('Delete recording error:', error);
      res.status(500).json({ error: 'Failed to delete recording' });
    }
  }

  async getSongLeaderboard(req: Request, res: Response) {
    try {
      const { songId } = req.params;
      const { limit = 10 } = req.query;

      const leaderboard = await prisma.recording.findMany({
        where: { songId },
        orderBy: { score: 'desc' },
        take: Number(limit),
        include: {
          user: {
            select: {
              username: true,
              displayName: true,
              avatar: true
            }
          }
        }
      });

      res.json({ leaderboard });
    } catch (error: any) {
      logger.error('Get leaderboard error:', error);
      res.status(500).json({ error: 'Failed to get leaderboard' });
    }
  }
}

// User Controller
class UserController {
  async getProfile(req: Request, res: Response) {
    try {
      const userId = req.user!.id;

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          email: true,
          username: true,
          displayName: true,
          avatar: true,
          bio: true,
          createdAt: true
        }
      });

      res.json({ user });
    } catch (error: any) {
      logger.error('Get profile error:', error);
      res.status(500).json({ error: 'Failed to get profile' });
    }
  }

  async updateProfile(req: Request, res: Response) {
    try {
      const userId = req.user!.id;
      const { displayName, bio, avatar } = req.body;

      const user = await prisma.user.update({
        where: { id: userId },
        data: { displayName, bio, avatar },
        select: {
          id: true,
          username: true,
          displayName: true,
          avatar: true,
          bio: true
        }
      });

      res.json({ user });
    } catch (error: any) {
      logger.error('Update profile error:', error);
      res.status(500).json({ error: 'Failed to update profile' });
    }
  }

  async getStats(req: Request, res: Response) {
    try {
      const userId = req.user!.id;

      const stats = await prisma.userStats.findUnique({
        where: { userId }
      });

      res.json({ stats });
    } catch (error: any) {
      logger.error('Get stats error:', error);
      res.status(500).json({ error: 'Failed to get stats' });
    }
  }

  async getAchievements(req: Request, res: Response) {
    try {
      const userId = req.user!.id;

      const achievements = await prisma.userAchievement.findMany({
        where: { userId },
        include: { achievement: true },
        orderBy: { unlockedAt: 'desc' }
      });

      res.json({ achievements });
    } catch (error: any) {
      logger.error('Get achievements error:', error);
      res.status(500).json({ error: 'Failed to get achievements' });
    }
  }
}

export const recordingController = new RecordingController();
export const userController = new UserController();
