import React, { useState, useEffect } from 'react';
import CodeEditor from './components/CodeEditor';
import PromptInput from './components/PromptInput';
import CollaborationPanel from './components/CollaborationPanel';
import ApiService from './services/api';
import SocketService from './services/socket';
import './styles/App.css';

function App() {
  const [code, setCode] = useState('// Your generated code will appear here\n');
  const [language, setLanguage] = useState('javascript');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const [roomId, setRoomId] = useState('');
  const [isCollaborating, setIsCollaborating] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    SocketService.connect();

    SocketService.on('code-updated', (data) => {
      setCode(data.code);
      if (data.language) setLanguage(data.language);
    });

    SocketService.on('user-joined', (data) => {
      setUsers(prev => [...prev, data]);
    });

    SocketService.on('user-left', (data) => {
      setUsers(prev => prev.filter(u => u.userId !== data.userId));
    });

    return () => {
      SocketService.disconnect();
    };
  }, []);

  const handleGenerateCode = async (prompt) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await ApiService.generateCode(prompt, language, sessionId);
      setCode(response.code);
    } catch (err) {
      setError(err.message || 'Failed to generate code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDebugCode = async (errorMsg) => {
    setIsLoading(true);
    setError('');

    try {
      const response = await ApiService.debugCode(code, errorMsg, language);
      alert(response.suggestion);
    } catch (err) {
      setError(err.message || 'Failed to debug code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplainCode = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await ApiService.explainCode(code, language);
      alert(response.explanation);
    } catch (err) {
      setError(err.message || 'Failed to explain code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCodeChange = (newCode) => {
    setCode(newCode);
    if (isCollaborating) {
      SocketService.emit('code-change', { code: newCode, language });
    }
  };

  const handleJoinRoom = (room, username) => {
    SocketService.emit('join-room', { roomId: room, username });
    setRoomId(room);
    setIsCollaborating(true);

    SocketService.on('room-joined', (data) => {
      setCode(data.code);
      setLanguage(data.language);
      setUsers(data.users);
    });
  };

  const handleLeaveRoom = () => {
    SocketService.emit('leave-room', { roomId });
    setIsCollaborating(false);
    setRoomId('');
    setUsers([]);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>AI Code Assistant</h1>
        <div className="language-selector">
          <label>Language: </label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="typescript">TypeScript</option>
            <option value="go">Go</option>
          </select>
        </div>
      </header>

      <div className="main-container">
        <div className="editor-section">
          <PromptInput
            onSubmit={handleGenerateCode}
            isLoading={isLoading}
          />

          {error && <div className="error-message">{error}</div>}

          <CodeEditor
            code={code}
            language={language}
            onChange={handleCodeChange}
          />

          <div className="action-buttons">
            <button onClick={handleExplainCode} disabled={isLoading}>
              Explain Code
            </button>
            <button onClick={() => {
              const errorMsg = prompt('Enter the error message:');
              if (errorMsg) handleDebugCode(errorMsg);
            }} disabled={isLoading}>
              Debug Code
            </button>
          </div>
        </div>

        <CollaborationPanel
          isCollaborating={isCollaborating}
          roomId={roomId}
          users={users}
          onJoinRoom={handleJoinRoom}
          onLeaveRoom={handleLeaveRoom}
        />
      </div>
    </div>
  );
}

export default App;
