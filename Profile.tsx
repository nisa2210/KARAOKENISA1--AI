// Profile.tsx
import { useEffect, useState } from 'react';
import { User, Trophy, Music, Award } from 'lucide-react';
import { userApi, recordingsApi } from '@/services/api';
import { UserStats, Recording } from '@/types';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store';

export default function Profile() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<UserStats | null>(null);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, recordingsRes] = await Promise.all([
        userApi.getStats(),
        recordingsApi.getAll()
      ]);
      setStats(statsRes.stats);
      setRecordings(recordingsRes.recordings);
    } catch (error) {
      toast.error('Error al cargar datos');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* User Info Card */}
        <div className="card mb-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white text-3xl font-bold">
              {user?.displayName?.[0] || user?.username?.[0] || 'U'}
            </div>
            <div>
              <h1 className="text-3xl font-bold">{user?.displayName || user?.username}</h1>
              <p className="text-gray-600">{user?.email}</p>
              <div className="flex gap-2 mt-2">
                <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold">
                  Nivel {stats?.level || 1}
                </span>
                <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-semibold">
                  {stats?.totalPoints || 0} pts
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="card text-center">
            <Music className="w-8 h-8 mx-auto mb-2 text-primary-500" />
            <div className="text-3xl font-bold">{stats?.totalSongs || 0}</div>
            <div className="text-sm text-gray-600">Canciones</div>
          </div>
          <div className="card text-center">
            <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
            <div className="text-3xl font-bold">{stats?.totalRecordings || 0}</div>
            <div className="text-sm text-gray-600">Grabaciones</div>
          </div>
          <div className="card text-center">
            <Award className="w-8 h-8 mx-auto mb-2 text-green-500" />
            <div className="text-3xl font-bold">{stats?.averageScore.toFixed(0) || 0}</div>
            <div className="text-sm text-gray-600">Promedio</div>
          </div>
          <div className="card text-center">
            <Trophy className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <div className="text-3xl font-bold">{stats?.bestScore.toFixed(0) || 0}</div>
            <div className="text-sm text-gray-600">Mejor</div>
          </div>
        </div>

        {/* Recent Recordings */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Grabaciones Recientes</h2>
          {recordings.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No hay grabaciones todavía</p>
          ) : (
            <div className="space-y-3">
              {recordings.slice(0, 5).map((recording) => (
                <div key={recording.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-semibold">{recording.song?.title || 'Sin título'}</h3>
                    <p className="text-sm text-gray-600">{recording.song?.artist || 'Desconocido'}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">{recording.score.toFixed(0)}</div>
                    <div className="text-sm text-gray-600">puntos</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
