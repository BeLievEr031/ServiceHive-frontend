import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const useSocket = () => {
  const socketRef = useRef(null);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated && user) {
      // Connect to socket
      socketRef.current = io(SOCKET_URL, {
        withCredentials: true
      });

      // Join user's room for private notifications
      socketRef.current.emit('join', user._id);

      // Listen for hired notifications
      socketRef.current.on('hired', (data) => {
        toast.success(data.message, {
          duration: 5000,
          icon: '🎉'
        });
      });

      return () => {
        if (socketRef.current) {
          socketRef.current.disconnect();
        }
      };
    }
  }, [isAuthenticated, user]);

  return socketRef.current;
};

export default useSocket;
