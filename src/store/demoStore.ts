import { createComponentLogger } from '@/src/lib/logger';
import type { DemoFile, FileMap } from '@/src/types/demo';
import { create } from 'zustand';

const logger = createComponentLogger('demoStore');

const initialFiles: FileMap = {
  'index.html': {
    name: 'index.html',
    language: 'html',
    content: `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>KodMod App</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div id="app"></div>
</body>
</html>`
  },
  'app.js': {
    name: 'app.js',
    language: 'javascript',
    content: `const app = document.getElementById('app');
app.innerHTML = ` + "`" + `
  <div class="container">
    <h1>Hello KodMod!</h1>
    <p>Your mobile-first IDE is ready.</p>
    <button onclick="alert('Welcome to KodMod!')">Click me</button>
  </div>
` + "`" + `;`
  },
  'styles.css': {
    name: 'styles.css',
    language: 'css',
    content: `body {
  font-family: system-ui, -apple-system, sans-serif;
  margin: 0;
  padding: 20px;
  background: #0B0F14;
  color: #E6EDF3;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

h1 {
  color: #E6EDF3;
  margin-bottom: 20px;
}

button {
  background: #1E6FFF;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
}

button:hover {
  background: #0056d3;
}`
  }
};

function inferLanguageFromFilename(filename: string): DemoFile['language'] {
  const lower = filename.toLowerCase();
  if (lower.endsWith('.html')) return 'html';
  if (lower.endsWith('.css')) return 'css';
  return 'javascript';
}

function initialContentFor(filename: string): string {
  const lang = inferLanguageFromFilename(filename);
  if (lang === 'html') {
    return '<!doctype html>\n<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>New Document</title></head><body><div id="app"></div></body></html>';
  }
  if (lang === 'css') {
    return '/* New stylesheet */\nbody {\n  font-family: system-ui, -apple-system, sans-serif;\n}';
  }
  return '// New script file\nconsole.log("Hello from new file");';
}

function isValidFilename(filename: string): boolean {
  if (filename.length < 1 || filename.length > 64) return false;
  if (!filename.includes('.')) return false;
  return /^[a-zA-Z0-9._-]+$/.test(filename);
}

interface DemoState {
  files: FileMap;
  fileOrder: Array<keyof FileMap>;
  activeFile: keyof FileMap;
  getActiveFile: () => DemoFile;
  updateFileContent: (filename: keyof FileMap, content: string) => void;
  switchFile: (filename: keyof FileMap) => void;
  createFile: (filename: string) => void;
  deleteFile: (filename: keyof FileMap) => void;
  reorderFile: (fromIndex: number, toIndex: number) => void;
  replaceAllFiles: (newFiles: FileMap, activeFile?: keyof FileMap) => void;
}

export const useDemoStore = create<DemoState>((set, get) => ({
  files: initialFiles,
  fileOrder: Object.keys(initialFiles) as Array<keyof FileMap>,
  activeFile: 'index.html',
  getActiveFile: () => get().files[get().activeFile],
  updateFileContent: (filename, content) => {
    set((state) => ({
      files: {
        ...state.files,
        [filename]: { ...state.files[filename], content },
      },
    }));
    logger.debug('File content updated', { filename });
  },
  switchFile: (filename) => {
    const exists = Boolean(get().files[filename]);
    if (!exists) {
      logger.warn('Attempted to switch to non-existent file', { filename });
      return;
    }
    set({ activeFile: filename });
    logger.info('Active file switched', { filename });
  },
  createFile: (filename) => {
    const trimmed = filename.trim();
    if (!isValidFilename(trimmed)) {
      logger.warn('Invalid filename provided', { filename });
      return;
    }
    const files = get().files;
    if (files[trimmed as keyof FileMap]) {
      logger.warn('File already exists', { filename: trimmed });
      return;
    }
    const language = inferLanguageFromFilename(trimmed);
    const content = initialContentFor(trimmed);
    const newFile: DemoFile = { name: trimmed, language, content };
    set((state) => ({
      files: { ...state.files, [trimmed]: newFile },
      fileOrder: [...state.fileOrder, trimmed as keyof FileMap],
      activeFile: trimmed as keyof FileMap,
    }));
    logger.info('File created', { filename: trimmed, language });
  },
  deleteFile: (filename) => {
    const filesCopy = { ...get().files };
    if (!filesCopy[filename]) {
      logger.warn('Attempted to delete non-existent file', { filename });
      return;
    }
    const order = [...get().fileOrder].filter((f) => f !== filename);
    // Ensure at least one file remains
    if (order.length === 0) {
      logger.warn('Cannot delete the last remaining file', { filename });
      return;
    }
    delete filesCopy[filename];
    const nextActive = get().activeFile === filename ? (order[0] as keyof FileMap) : get().activeFile;
    set({ files: filesCopy, fileOrder: order, activeFile: nextActive });
    logger.info('File deleted', { filename });
  },
  reorderFile: (fromIndex, toIndex) => {
    const order = [...get().fileOrder];
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= order.length || toIndex >= order.length) {
      logger.warn('Invalid reorder indices', { fromIndex, toIndex });
      return;
    }
    const [moved] = order.splice(fromIndex, 1);
    order.splice(toIndex, 0, moved);
    set({ fileOrder: order });
    logger.info('Files reordered', { fromIndex, toIndex });
  },
  replaceAllFiles: (newFiles, activeFile) => {
    const order = Object.keys(newFiles) as Array<keyof FileMap>;
    const nextActive = activeFile && newFiles[activeFile] ? activeFile : (order[0] as keyof FileMap);
    set({ files: newFiles, fileOrder: order, activeFile: nextActive });
    logger.info('Files replaced', { fileCount: order.length });
  },
})); 