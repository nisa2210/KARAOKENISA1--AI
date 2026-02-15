import { Link, useNavigate } from 'react-router-dom';
import { Mic2, User, LogOut, Music, Trophy, Settings } from 'lucide-react';
import { useAuthStore } from '@/store';
import { authApi } from '@/services/api';
import toast from 'react-hot-toast';

export default function Header() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authApi.logout();
      logout();
      toast.success('Sesión cerrada correctamente');
      navigate('/');
    } catch (error) {
      toast.error('Error al cerrar sesión');
    }
  };

  return (
    <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-2xl hover:scale-105 transition-transform">
            <Mic2 className="w-8 h-8" />
            <span>Karaoke AI</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/songs" className="text-white hover:text-primary-200 transition-colors flex items-center gap-2">
              <Music className="w-5 h-5" />
              <span>Canciones</span>
            </Link>
            
            {isAuthenticated && (
              <>
                <Link to="/leaderboard" className="text-white hover:text-primary-200 transition-colors flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  <span>Ranking</span>
                </Link>
                <Link to="/profile" className="text-white hover:text-primary-200 transition-colors flex items-center gap-2">
                  <User className="w-5 h-5" />
                  <span>Perfil</span>
                </Link>
              </>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <div className="hidden md:flex items-center gap-2 text-white">
                  <div className="w-8 h-8 rounded-full bg-primary-400 flex items-center justify-center">
                    {user?.displayName?.[0] || user?.username?.[0] || 'U'}
                  </div>
                  <span className="font-medium">{user?.displayName || user?.username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="hidden md:inline">Salir</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary">
                  Iniciar Sesión
                </Link>
                <Link to="/register" className="btn btn-primary hidden md:flex">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
