# AI Code Assistant Platform

An AI-powered development assistant that generates and debugs code from natural language prompts with real-time collaboration features.

## Features

- **AI Code Generation**: Generate code from natural language descriptions using OpenAI GPT models
- **Multi-Language Support**: JavaScript, Python, Java, TypeScript, and Go
- **Code Debugging**: Get AI-powered suggestions to fix errors in your code
- **Code Explanation**: Understand complex code with plain English explanations
- **Real-Time Collaboration**: Work together with other developers in shared coding sessions
- **Session Management**: Context-aware conversations with Redis-backed session storage
- **WebSocket Communication**: Instant code synchronization across multiple users
- **Modern Code Editor**: Feature-rich editor with syntax highlighting and auto-completion

## Architecture

### Backend (Node.js + Express)
- **Express Server**: RESTful API endpoints for code operations
- **Socket.IO**: WebSocket server for real-time collaboration
- **OpenAI Integration**: GPT-3.5-turbo for code generation, debugging, and explanations
- **Redis**: Session storage for conversation context
- **Service-Oriented Design**: Modular services for scalability

### Frontend (React)
- **React 18**: Modern UI with hooks and functional components
- **CodeMirror 6**: Advanced code editor with syntax highlighting
- **Socket.IO Client**: Real-time event handling for collaboration
- **Axios**: HTTP client for API communication
- **Responsive Design**: Mobile-friendly interface

## Tech Stack

- **Backend**: Node.js, Express.js, Socket.IO, Redis
- **Frontend**: React, CodeMirror, Socket.IO Client
- **AI**: OpenAI GPT-3.5-turbo API
- **Languages**: JavaScript, TypeScript

## Prerequisites

- Node.js 16+ and npm
- Redis (optional, for session persistence)
- OpenAI API key

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/ai-code-assistant.git
cd ai-code-assistant
```

### 2. Install backend dependencies
```bash
cd server
npm install
```

### 3. Install frontend dependencies
```bash
cd ../client
npm install
```

### 4. Configure environment variables

**Backend** (`server/.env`):
```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key
CLIENT_URL=http://localhost:3000
REDIS_URL=redis://localhost:6379  # Optional
NODE_ENV=development
```

**Frontend** (`client/.env`):
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 5. Start Redis (optional)
```bash
# macOS
brew services start redis

# Linux
sudo systemctl start redis

# Docker
docker run -d -p 6379:6379 redis
```

## Running the Application

### Development Mode

**Terminal 1 - Backend**:
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend**:
```bash
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Usage

### 1. Generate Code
- Select your target programming language from the dropdown
- Enter a natural language prompt (e.g., "Create a function to calculate factorial")
- Click "Generate Code" to get AI-generated code

### 2. Debug Code
- Write or paste code in the editor
- Click "Debug Code"
- Enter the error message
- Receive AI-powered debugging suggestions

### 3. Explain Code
- Write or paste code in the editor
- Click "Explain Code"
- Get a plain English explanation of what the code does

### 4. Collaborate in Real-Time
- Enter your username
- Create a new room or join an existing one using a Room ID
- Share the Room ID with collaborators
- Edit code together with live synchronization

## API Endpoints

### POST `/api/code/generate`
Generate code from a prompt
```json
{
  "prompt": "function to reverse a string",
  "language": "javascript",
  "sessionId": "abc123"
}
```

### POST `/api/code/debug`
Debug code with error message
```json
{
  "code": "function test() { return undefined.value }",
  "error": "Cannot read property 'value' of undefined",
  "language": "javascript"
}
```

### POST `/api/code/explain`
Explain code functionality
```json
{
  "code": "const sum = arr => arr.reduce((a,b) => a+b, 0)",
  "language": "javascript"
}
```

## WebSocket Events

### Client → Server
- `join-room`: Join a collaboration room
- `leave-room`: Leave current room
- `code-change`: Broadcast code changes
- `cursor-move`: Share cursor position
- `chat-message`: Send chat message

### Server → Client
- `room-joined`: Confirmation with room data
- `user-joined`: New user joined notification
- `user-left`: User left notification
- `code-updated`: Code synchronized from another user
- `cursor-moved`: Cursor position update
- `chat-message`: Broadcast chat message

## Performance

- **API Response Time**: ~500-2000ms (depends on OpenAI API)
- **WebSocket Latency**: <50ms for code synchronization
- **Session Storage**: Redis with 1-hour TTL
- **Concurrent Users**: Supports multiple simultaneous collaboration rooms

## Project Structure

```
ai-code-assistant/
├── server/
│   ├── routes/
│   │   └── code.js          # API routes
│   ├── services/
│   │   ├── openai.js        # OpenAI integration
│   │   ├── session.js       # Redis session management
│   │   └── websocket.js     # WebSocket handlers
│   ├── index.js             # Server entry point
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CodeEditor.js
│   │   │   ├── PromptInput.js
│   │   │   └── CollaborationPanel.js
│   │   ├── services/
│   │   │   ├── api.js       # HTTP client
│   │   │   └── socket.js    # WebSocket client
│   │   ├── styles/
│   │   │   └── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Security Considerations

- **API Keys**: Never commit `.env` files; use environment variables
- **Rate Limiting**: Implement rate limiting for production use
- **Input Validation**: Sanitize all user inputs
- **WebSocket Auth**: Add authentication for production collaboration features
- **CORS**: Configure CORS properly for production domains

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Code history and version control
- [ ] Support for more programming languages
- [ ] Code formatting and linting
- [ ] Export generated code to files
- [ ] Syntax error detection before debugging
- [ ] Voice-to-code feature
- [ ] Code templates library
- [ ] Collaborative whiteboard
- [ ] Video/audio chat integration

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Author

Vamsi Makke
- GitHub: [@vamsimakke87](https://github.com/vamsimakke87)
- LinkedIn: [Vamsi Makke](https://linkedin.com/in/vamsi-makke)

## Acknowledgments

- OpenAI for GPT API
- Socket.IO for real-time communication
- CodeMirror for the code editor component
