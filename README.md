# KodMod 📱💻

> A mobile-first IDE that empowers anyone with just a smartphone to build web applications using AI assistance.

## Vision

KodMod democratizes programming by providing a complete development environment that works entirely on mobile devices. No computer needed - just your phone and creativity.

## Features

### 🚀 Mobile-First Design

- Optimized for touch interfaces
- Swipe navigation between code and preview
- Thumb-friendly UI elements
- Works on any screen size

### 🤖 AI-Powered Development

- Natural language to code conversion
- Context-aware suggestions
- Error fixing assistance
- Code optimization recommendations

### 💡 Languages Supported

- **JavaScript** - Modern ES6+ features
- **TypeScript** - Full type checking
- **Python** - With Pyodide integration
- **HTML/CSS** - Complete web stack

### ⚡ Live Preview

- Real-time code execution
- Instant visual feedback
- Mobile-responsive testing
- Debugging capabilities

## Quick Start

### Prerequisites

- Node.js 18+
- A GPU server for Ollama (optional for local development)

### Installation

Clone the repository
git clone <https://github.com/yourusername/kodmod.git>
cd kodmod

Install dependencies
npm install

Start development server
npm run dev

text

### Setting up AI Backend

1. **Install Ollama** on your server:
curl -fsSL <https://ollama.ai/install.sh> | sh

2. **Pull the recommended model**:
ollama pull openai-oss-20b

3. **Start Ollama server**:
ollama serve

4. **Configure environment** (create `.env.local`):
VITE_OLLAMA_URL=<http://your-server:11434>
VITE_OLLAMA_MODEL=openai-oss-20b

## Usage

### Basic Workflow

1. **Open KodMod** on your mobile browser
2. **Start coding** in the Code screen with Monaco Editor
3. **Use AI assistance** by typing natural language prompts
4. **Preview instantly** by swiping to Preview screen
5. **Iterate and improve** with AI suggestions

### Example Prompts

- "Create a todo app with local storage"
- "Add a dark mode toggle to this page"
- "Make this component responsive for mobile"
- "Fix the TypeScript errors in this code"
- "Optimize this function for better performance"

### File Management

- Switch between files using tabs
- Create new files with the + button
- AI can create and modify multiple files
- Export your project when ready

## Deployment

### Production Build

npm run build
npm run preview

### Docker Deployment

Build the image
docker build -t kodmod .

Run the container
docker run -p 3000:3000 kodmod

### Kubernetes

kubectl apply -f k8s/

## Architecture

### Frontend Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Monaco Editor** - Code editing
- **Zustand** - State management

### AI Integration

- **Ollama** - Local LLM hosting
- **OpenAI OSS 20B** - Default model
- **Custom prompts** - Optimized for code generation

### Mobile Optimizations

- Touch-first interactions
- Responsive grid layouts
- Swipe gesture support
- Virtual keyboard handling

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Style

- Follow the project's ESLint configuration
- Use Prettier for formatting
- Write meaningful commit messages
- Add JSDoc comments for public APIs

## Roadmap

See [TODO.md](TODO.md) for detailed development plans and progress tracking.

## Community

- **Discord**: [Join our community](https://discord.gg/kodmod)
- **GitHub Discussions**: Share ideas and get help
- **Twitter**: [@kodmod_ide](https://twitter.com/kodmod_ide)

## License

KodMod is completely free and open-source software licensed under the [MIT License](LICENSE).

## Acknowledgments

- **Monaco Editor** - Microsoft's excellent web editor
- **Ollama** - Making local AI accessible
- **React Community** - For the amazing ecosystem
- **Open Source AI** - For democratizing AI technology

---

**Made with ❤️ for developers everywhere who believe coding should be accessible to all.**
