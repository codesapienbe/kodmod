# KodMod Development Roadmap

## Phase 1: Core Foundation ✅

- [x] Basic React app structure with Vite
- [x] Mobile-first responsive design
- [x] Two-screen architecture (Code/Preview)
- [x] Monaco Editor integration
- [x] Slide navigation between screens
- [x] Professional dark theme
- [x] Basic file management (HTML, JS, CSS)
- [x] Shared prompt input component
- [x] Ollama AI integration
- [x] Live preview functionality

## Phase 2: Enhanced Editor (In Progress)

- [x] File tree/explorer component
- [x] Syntax error highlighting
- [ ] Auto-completion and IntelliSense
- [x] Code formatting (Prettier integration)
- [x] Find and replace functionality
- [x] Multiple file tabs with overflow handling
- [x] Drag and drop file reordering
- [x] File creation/deletion UI
- [x] Import/export project functionality

## Phase 3: Advanced AI Features

- [ ] Context-aware code suggestions
- [ ] Error explanation and fixing
- [ ] Code optimization suggestions
- [ ] Natural language to code conversion
- [ ] Code commenting generation
- [ ] Refactoring assistance
- [ ] Multiple AI model support
- [ ] AI conversation history
- [ ] Custom prompt templates

## Phase 4: Python Support

- [ ] Pyodide integration for client-side Python
- [ ] Python syntax highlighting
- [ ] Python package management UI
- [ ] Python REPL integration
- [ ] Jupyter-style notebook cells
- [ ] Python error handling and debugging
- [ ] Scientific computing libraries support

## Phase 5: Collaboration & Sharing

- [ ] Project sharing via URLs
- [ ] Real-time collaborative editing
- [ ] Version control (Git integration)
- [ ] Project templates gallery
- [ ] Community code snippets
- [ ] Export to GitHub/GitLab
- [ ] Project forking functionality

## Phase 6: Performance & PWA

- [ ] Service worker implementation
- [ ] Offline mode support
- [ ] File caching strategies
- [ ] Bundle size optimization
- [ ] Lazy loading improvements
- [ ] PWA installation prompts
- [ ] Background sync for AI requests

## Phase 7: Developer Experience

- [ ] Debug console integration
- [ ] Network request monitoring
- [ ] Performance profiling tools
- [ ] Error boundary improvements
- [ ] Accessibility enhancements
- [ ] Keyboard shortcuts
- [ ] Voice coding support (experimental)

## Deployment & Infrastructure

- [ ] Docker containerization
- [ ] Kubernetes deployment configs
- [ ] CI/CD pipeline setup
- [ ] Automated testing in pipeline
- [ ] Production monitoring
- [ ] Analytics integration
- [ ] User feedback system

## Bug Tracking

### High Priority

- [ ] Monaco Editor not disposing properly on unmount
- [ ] Preview iframe security concerns
- [ ] Mobile keyboard covering input on iOS
- [ ] Use `qwen:2.5-coder-7b` as Ollama model to send the queries and receive new code changes.

### Medium Priority

- [x] File name validation
- [ ] Better error messages for AI failures
- [ ] Improve touch scrolling in Monaco

### Low Priority

- [ ] Dark/light theme toggle
- [ ] Font size customization
- [ ] Export themes

## Research & Experiments

- [ ] WebAssembly for better performance
- [ ] WebGPU for AI model inference
- [ ] WebRTC for real-time collaboration
- [ ] Local AI model support (TensorFlow.js)
- [ ] Voice-to-code functionality
- [ ] AR/VR coding interface concepts
