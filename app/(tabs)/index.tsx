import { AutocompleteBar } from '@/src/components/AutocompleteBar';
import { FileActionsBar } from '@/src/components/FileActionsBar';
import { FileExplorer } from '@/src/components/FileExplorer';
import { FindReplaceBar } from '@/src/components/FindReplaceBar';
import { FormatButton } from '@/src/components/FormatButton';
import { ImportExportBar } from '@/src/components/ImportExportBar';
import { SyntaxPanel } from '@/src/components/SyntaxPanel';
import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { WebView } from 'react-native-webview';

const logger = createComponentLogger('SinglePageApp');

function buildPreviewHtml(files: ReturnType<typeof useDemoStore.getState>['files']): string {
  try {
    const htmlContent = files['index.html']?.content ?? '<!doctype html><html><body><div id="app"></div></body></html>';
    const jsContent = files['app.js']?.content ?? '';
    const cssContent = files['styles.css']?.content ?? '';

    let finalHtml = htmlContent;

    if (cssContent && finalHtml.includes('</head>')) {
      finalHtml = finalHtml.replace('</head>', `<style>\n${cssContent}\n</style></head>`);
    }

    if (jsContent && finalHtml.includes('</body>')) {
      const safeJs = `'use strict';\ntry {\n${jsContent}\n} catch (e) {\n  console.error('Runtime error:', e);\n}`;
      finalHtml = finalHtml.replace('</body>', `<script>\n${safeJs}\n</script></body>`);
    }

    return finalHtml;
  } catch (error) {
    logger.error('Failed to build preview HTML', { error: String(error) });
    return '<!doctype html><html><body><pre>Preview error</pre></body></html>';
  }
}

export default function SinglePageApp() {
  const files = useDemoStore((s) => s.files);
  const activeFile = useDemoStore((s) => s.activeFile);
  const getActiveFile = useDemoStore((s) => s.getActiveFile);
  const updateFileContent = useDemoStore((s) => s.updateFileContent);

  const [editorText, setEditorText] = useState(getActiveFile().content);
  const editorRef = useRef<TextInput>(null);

  useEffect(() => {
    logger.info('SPA mounted', { platform: Platform.OS });
    return () => logger.info('SPA unmounted');
  }, []);

  useEffect(() => {
    setEditorText(getActiveFile().content);
  }, [activeFile, getActiveFile]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      updateFileContent(activeFile, editorText);
    }, 300);
    return () => clearTimeout(timeout);
  }, [editorText, activeFile, updateFileContent]);

  const previewHtml = useMemo(() => buildPreviewHtml(files), [files]);

  function insertSnippet(snippet: string) {
    const input = editorRef.current as any;
    try {
      const selection = input?.state?.selection || { start: editorText.length, end: editorText.length };
      const start = selection.start ?? editorText.length;
      const end = selection.end ?? start;
      const next = editorText.slice(0, start) + snippet + editorText.slice(end);
      setEditorText(next);
    } catch (error) {
      setEditorText((t) => t + snippet);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>KodMod</Text>
        <Text style={styles.subtitle}>Mobile-first IDE (Single Page)</Text>
      </View>

      <FileExplorer />
      <FileActionsBar />
      <FindReplaceBar />
      <ImportExportBar />

      <AutocompleteBar onInsert={insertSnippet} />

      <View style={styles.editorContainer}>
        <FormatButton />
        <TextInput
          ref={editorRef}
          style={styles.editor}
          multiline
          value={editorText}
          onChangeText={setEditorText}
          autoCorrect={false}
          autoCapitalize="none"
          spellCheck={false}
          accessibilityLabel="Code editor"
        />
      </View>

      <SyntaxPanel />

      <View style={styles.previewContainer}>
        <WebView
          originWhitelist={["*"]}
          source={{ html: previewHtml }}
          javaScriptEnabled
          allowFileAccess={false}
          setSupportMultipleWindows={false}
          onContentProcessDidTerminate={() => logger.warn('WebView content process terminated')}
          onHttpError={(e) => logger.warn('WebView HTTP error', { statusCode: e.nativeEvent.statusCode })}
          onError={(e) => logger.error('WebView error', { description: e.nativeEvent.description })}
          style={styles.webview}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 4,
    opacity: 0.7,
  },
  editorContainer: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  editor: {
    minHeight: 160,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    padding: 12,
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }),
  },
  previewContainer: {
    flex: 1,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ccc',
  },
  webview: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
