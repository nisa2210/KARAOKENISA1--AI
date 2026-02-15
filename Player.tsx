import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Pause, Square, Mic, Volume2 } from 'lucide-react';
import { songsApi } from '@/services/api';
import { Song } from '@/types';
import toast from 'react-hot-toast';

export default function Player() {
  const { songId } = useParams();
  const navigate = useNavigate();
  const [song, setSong] = useState<Song | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(70);

  useEffect(() => {
    loadSong();
  }, [songId]);

  const loadSong = async () => {
    try {
      const response = await songsApi.getById(songId!);
      setSong(response.song);
    } catch (error) {
      toast.error('Error al cargar la canción');
      navigate('/songs');
    } finally {
      setIsLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!song) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Song Info */}
        <div className="card mb-6">
          <div className="flex items-center gap-6">
            <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center flex-shrink-0">
              <Mic className="w-16 h-16 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">{song.title}</h1>
              <p className="text-xl text-gray-600">{song.artist}</p>
              <div className="flex gap-4 mt-3">
                <span className="px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm">
                  {song.genre}
                </span>
                <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm">
                  {'★'.repeat(song.difficulty)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Player Controls */}
        <div className="card">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 transition-all"
                style={{ width: `${(currentTime / song.duration) * 100}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(song.duration)}</span>
            </div>
          </div>

          {/* Lyrics Display */}
          <div className="bg-gray-50 rounded-xl p-8 mb-6 min-h-[200px] flex items-center justify-center">
            <p className="text-2xl font-bold text-center text-primary-600">
              Las letras aparecerán aquí...
            </p>
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center gap-4 mb-6">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="btn btn-primary w-16 h-16 rounded-full"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>
            <button className="btn btn-secondary w-16 h-16 rounded-full">
              <Square className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={`btn w-16 h-16 rounded-full ${isRecording ? 'btn-primary' : 'btn-secondary'}`}
            >
              <Mic className="w-6 h-6" />
            </button>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-4">
            <Volume2 className="w-5 h-5 text-gray-600" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="flex-1"
            />
            <span className="text-sm text-gray-600 w-12">{volume}%</span>
          </div>
        </div>

        {/* Info Card */}
        <div className="card mt-6 bg-gradient-to-r from-blue-50 to-purple-50">
          <h3 className="font-bold mb-2">💡 Consejo</h3>
          <p className="text-sm text-gray-700">
            Esta es una versión demo del reproductor. La funcionalidad completa de separación de voces
            y análisis de pitch estará disponible cuando conectes con el backend.
          </p>
        </div>
      </div>
    </div>
  );
}
