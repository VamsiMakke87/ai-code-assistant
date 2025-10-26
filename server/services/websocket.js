const { v4: uuidv4 } = require('uuid');

class WebSocketService {
  constructor(io) {
    this.io = io;
    this.rooms = new Map();
    this.users = new Map();
  }

  initialize() {
    this.io.on('connection', (socket) => {
      console.log('New client connected:', socket.id);
      this.users.set(socket.id, { id: socket.id, username: 'Anonymous' });

      socket.on('join-room', (data) => {
        this.handleJoinRoom(socket, data);
      });

      socket.on('leave-room', (data) => {
        this.handleLeaveRoom(socket, data);
      });

      socket.on('code-change', (data) => {
        this.handleCodeChange(socket, data);
      });

      socket.on('cursor-move', (data) => {
        this.handleCursorMove(socket, data);
      });

      socket.on('chat-message', (data) => {
        this.handleChatMessage(socket, data);
      });

      socket.on('disconnect', () => {
        this.handleDisconnect(socket);
      });
    });
  }

  handleJoinRoom(socket, data) {
    const { roomId, username } = data;
    const room = roomId || uuidv4();

    socket.join(room);

    if (!this.rooms.has(room)) {
      this.rooms.set(room, {
        id: room,
        users: new Set(),
        code: '',
        language: 'javascript'
      });
    }

    const roomData = this.rooms.get(room);
    roomData.users.add(socket.id);

    this.users.set(socket.id, { ...this.users.get(socket.id), username, room });

    socket.emit('room-joined', {
      roomId: room,
      code: roomData.code,
      language: roomData.language,
      users: Array.from(roomData.users).map(id => this.users.get(id))
    });

    socket.to(room).emit('user-joined', {
      userId: socket.id,
      username
    });

    console.log(`User ${username} joined room ${room}`);
  }

  handleLeaveRoom(socket, data) {
    const user = this.users.get(socket.id);
    if (!user || !user.room) return;

    const { room } = user;
    const roomData = this.rooms.get(room);

    if (roomData) {
      roomData.users.delete(socket.id);
      socket.to(room).emit('user-left', { userId: socket.id });

      if (roomData.users.size === 0) {
        this.rooms.delete(room);
      }
    }

    socket.leave(room);
    user.room = null;
  }

  handleCodeChange(socket, data) {
    const user = this.users.get(socket.id);
    if (!user || !user.room) return;

    const { code, language } = data;
    const roomData = this.rooms.get(user.room);

    if (roomData) {
      roomData.code = code;
      if (language) roomData.language = language;

      socket.to(user.room).emit('code-updated', {
        code,
        language,
        userId: socket.id
      });
    }
  }

  handleCursorMove(socket, data) {
    const user = this.users.get(socket.id);
    if (!user || !user.room) return;

    socket.to(user.room).emit('cursor-moved', {
      userId: socket.id,
      position: data.position
    });
  }

  handleChatMessage(socket, data) {
    const user = this.users.get(socket.id);
    if (!user || !user.room) return;

    const message = {
      userId: socket.id,
      username: user.username,
      message: data.message,
      timestamp: new Date().toISOString()
    };

    this.io.to(user.room).emit('chat-message', message);
  }

  handleDisconnect(socket) {
    const user = this.users.get(socket.id);

    if (user && user.room) {
      const roomData = this.rooms.get(user.room);
      if (roomData) {
        roomData.users.delete(socket.id);
        socket.to(user.room).emit('user-left', { userId: socket.id });

        if (roomData.users.size === 0) {
          this.rooms.delete(user.room);
        }
      }
    }

    this.users.delete(socket.id);
    console.log('Client disconnected:', socket.id);
  }
}

module.exports = WebSocketService;
