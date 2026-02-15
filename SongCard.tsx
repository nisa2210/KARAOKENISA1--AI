import { Music, Clock, Heart, Play } from 'lucide-react';
import { Song } from '@/types';
import { useState } from 'react';
import { songsApi } from '@/services/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

interface SongCardProps {
  song: Song;
}

export default function SongCard({ song }: SongCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    
    try {
      const result = await songsApi.toggleFavorite(song.id);
      setIsFavorite(result.isFavorite);
      toast.success(result.isFavorite ? 'Añadido a favoritos' : 'Eliminado de favoritos');
    } catch (error) {
      toast.error('Error al actualizar favoritos');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlay = () => {
    navigate(`/play/${song.id}`);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'text-green-500';
    if (difficulty <= 3) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div 
      onClick={handlePlay}
      className="card hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
    >
      {/* Cover Image */}
      <div className="relative mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-primary-400 to-secondary-400 aspect-square">
        {song.coverImage ? (
          <img 
            src={song.coverImage} 
            alt={song.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Music className="w-20 h-20 text-white opacity-50" />
          </div>
        )}
        
        {/* Play overlay */}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
            <Play className="w-8 h-8 text-primary-500 ml-1" />
          </div>
        </div>

        {/* Favorite button */}
        <button
          onClick={handleToggleFavorite}
          disabled={isLoading}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center hover:scale-110 transition-transform"
        >
          <Heart 
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </button>

        {/* Difficulty badge */}
        <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur">
          <span className={`text-sm font-bold ${getDifficultyColor(song.difficulty)}`}>
            {'★'.repeat(song.difficulty)}
          </span>
        </div>
      </div>

      {/* Song Info */}
      <div className="space-y-2">
        <h3 className="font-bold text-lg text-gray-900 truncate group-hover:text-primary-600 transition-colors">
          {song.title}
        </h3>
        
        <p className="text-gray-600 text-sm truncate">
          {song.artist}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <Clock className="w-4 h-4" />
            <span>{formatDuration(song.duration)}</span>
          </div>

          {song.genre && (
            <span className="px-2 py-1 text-xs rounded-full bg-primary-100 text-primary-700">
              {song.genre}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
