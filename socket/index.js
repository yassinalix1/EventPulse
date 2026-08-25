const { Server } = require('socket.io');

function initSocket(httpServer) {
  const io = new Server(httpServer, {
    cors: { origin: '*' },
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.id}`);

    // Attendees join the room for the event they're viewing/registered for
    socket.on('join-event', (eventId) => {
      socket.join(eventId);
      console.log(`Socket ${socket.id} joined event room ${eventId}`);
    });

    socket.on('leave-event', (eventId) => {
      socket.leave(eventId);
      console.log(`Socket ${socket.id} left event room ${eventId}`);
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
}

module.exports = initSocket;
