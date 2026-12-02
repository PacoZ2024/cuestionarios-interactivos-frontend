import { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export function SocketProvider({ children }) {
  const [socket, setSocket] = useState(null);
  const [sessionPin, setSessionPin] = useState('');
  const [players, setPlayers] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const newSocket = io(
      import.meta.env.VITE_API_URL || 'http://localhost:3001',
      {
        autoConnect: true,
      },
    );

    setSocket(newSocket);

    // 1. El servidor confirma creación de sala al Host
    newSocket.on('session-created', ({ pin }) => {
      setSessionPin(pin);
      setPlayers([]);
      navigate('/host/lobby');
    });

    // 2. El servidor confirma ingreso al Player
    newSocket.on('joined-success', ({ pin }) => {
      setSessionPin(pin);
      setError('');
      navigate('/player/lobby');
    });

    // 3. Actualización de jugadores en tiempo real (Host y Player)
    newSocket.on('update-players', (updatedPlayers) => {
      setPlayers(updatedPlayers);
    });

    // 4. Inicia el juego o llega una nueva pregunta
    newSocket.on('new-question', ({ question, isHost }) => {
      setCurrentQuestion(question);
      navigate(isHost ? '/host/game' : '/player/game');
    });

    // 5. Fin de la partida o tabla de posiciones
    newSocket.on('game-over', (finalLeaderboard) => {
      setLeaderboard(finalLeaderboard);
    });

    // 6. Manejo de errores (ej. PIN inválido)
    newSocket.on('session-error', (msg) => {
      setError(msg);
    });

    return () => newSocket.close();
  }, [navigate]);

  // Funciones listas para llamar desde tus componentes
  const createSession = (quizId) => {
    if (socket) socket.emit('create-session', { quizId });
  };

  const joinSession = (pin, nickname) => {
    if (socket) socket.emit('join-session', { pin, nickname });
  };

  const startGame = () => {
    if (socket && sessionPin) socket.emit('start-game', { pin: sessionPin });
  };

  const nextQuestion = () => {
    if (socket && sessionPin) socket.emit('next-question', { pin: sessionPin });
  };

  const submitAnswer = (answerIndex) => {
    if (socket && sessionPin) {
      socket.emit('submit-answer', { pin: sessionPin, answerIndex });
    }
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        sessionPin,
        players,
        currentQuestion,
        leaderboard,
        error,
        createSession,
        joinSession,
        startGame,
        nextQuestion,
        submitAnswer,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}
