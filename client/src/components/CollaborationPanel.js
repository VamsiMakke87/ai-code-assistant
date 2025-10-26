import React, { useState } from 'react';

const CollaborationPanel = ({ isCollaborating, roomId, users, onJoinRoom, onLeaveRoom }) => {
  const [username, setUsername] = useState('');
  const [roomInput, setRoomInput] = useState('');

  const handleJoin = () => {
    if (username.trim() && roomInput.trim()) {
      onJoinRoom(roomInput, username);
    }
  };

  const generateRoomId = () => {
    const id = Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomInput(id);
  };

  return (
    <div className="collaboration-panel">
      <h3>Collaboration</h3>

      {!isCollaborating ? (
        <div className="join-room">
          <input
            type="text"
            placeholder="Your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="text"
            placeholder="Room ID"
            value={roomInput}
            onChange={(e) => setRoomInput(e.target.value)}
          />
          <button onClick={handleJoin}>Join Room</button>
          <button onClick={generateRoomId}>Generate Room ID</button>
        </div>
      ) : (
        <div className="room-info">
          <p><strong>Room ID:</strong> {roomId}</p>
          <button onClick={onLeaveRoom}>Leave Room</button>

          <div className="users-list">
            <h4>Active Users ({users.length})</h4>
            <ul>
              {users.map((user, index) => (
                <li key={index}>
                  <span className="user-indicator"></span>
                  {user.username || 'Anonymous'}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaborationPanel;
