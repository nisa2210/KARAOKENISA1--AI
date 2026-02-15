import { useState } from 'react';
import { Trophy, Medal, Crown } from 'lucide-react';

export default function Leaderboard() {
  // Mock data - reemplazar con API real
  const [leaderboard] = useState([
    { id: 1, username: 'Usuario1', score: 98, recordings: 50 },
    { id: 2, username: 'Usuario2', score: 95, recordings: 45 },
    { id: 3, username: 'Usuario3', score: 92, recordings: 40 },
    { id: 4, username: 'Usuario4', score: 89, recordings: 35 },
    { id: 5, username: 'Usuario5', score: 87, recordings: 30 },
  ]);

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-600" />;
      default:
        return <span className="text-lg font-bold text-gray-600">#{position}</span>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block p-4 rounded-full bg-white/20 backdrop-blur-lg mb-4">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Tabla de Clasificación
          </h1>
          <p className="text-white/80">
            Los mejores cantantes de Karaoke AI
          </p>
        </div>

        {/* Leaderboard */}
        <div className="card">
          <div className="space-y-4">
            {leaderboard.map((entry, index) => (
              <div
                key={entry.id}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                  index < 3
                    ? 'bg-gradient-to-r from-primary-50 to-secondary-50 border-2 border-primary-200'
                    : 'bg-gray-50'
                }`}
              >
                {/* Rank */}
                <div className="w-12 flex justify-center">
                  {getRankIcon(index + 1)}
                </div>

                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {entry.username[0]}
                </div>

                {/* User Info */}
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{entry.username}</h3>
                  <p className="text-sm text-gray-600">
                    {entry.recordings} grabaciones
                  </p>
                </div>

                {/* Score */}
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary-600">
                    {entry.score}
                  </div>
                  <div className="text-sm text-gray-600">puntos</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <div className="card mt-6 bg-gradient-to-r from-blue-50 to-purple-50">
          <h3 className="font-bold mb-2">🏆 ¿Cómo funciona?</h3>
          <p className="text-sm text-gray-700">
            El ranking se actualiza en tiempo real basado en el promedio de puntuaciones
            de tus mejores grabaciones. ¡Sigue cantando para subir de posición!
          </p>
        </div>
      </div>
    </div>
  );
}
