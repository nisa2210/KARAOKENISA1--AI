import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import { songsApi } from '@/services/api';
import SongCard from '@/components/SongCard';
import { Song } from '@/types';
import toast from 'react-hot-toast';

export default function Songs() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');

  const genres = ['all', 'Pop', 'Rock', 'Reggaeton', 'Balada', 'Hip Hop', 'Electrónica'];

  useEffect(() => {
    loadSongs();
  }, [selectedGenre]);

  const loadSongs = async () => {
    try {
      setIsLoading(true);
      const params: any = { limit: 20 };
      if (selectedGenre !== 'all') {
        params.genre = selectedGenre;
      }
      
      const response = await songsApi.getAll(params);
      setSongs(response.songs || []);
    } catch (error) {
      toast.error('Error al cargar canciones');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadSongs();
      return;
    }

    try {
      setIsLoading(true);
      const response = await songsApi.search(searchQuery);
      setSongs(response.songs || []);
    } catch (error) {
      toast.error('Error en la búsqueda');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Biblioteca de Canciones
        </h1>
        <p className="text-white/80">
          Encuentra tu canción favorita y empieza a cantar
        </p>
      </div>

      {/* Search and Filters */}
      <div className="card mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="input pl-10"
                placeholder="Buscar por título o artista..."
              />
            </div>
          </div>

          {/* Genre Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="input"
            >
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre === 'all' ? 'Todos los géneros' : genre}
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleSearch} className="btn btn-primary">
            Buscar
          </button>
        </div>
      </div>

      {/* Songs Grid */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      ) : songs.length === 0 ? (
        <div className="card text-center py-20">
          <p className="text-xl text-gray-600">
            No se encontraron canciones
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {songs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      )}
    </div>
  );
}
