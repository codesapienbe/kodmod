import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React from 'react';
import { Alert, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const logger = createComponentLogger('ImportExportBar');

// 256KB limit for demo safety
const MAX_IMPORT_SIZE = 256 * 1024;

export function ImportExportBar() {
  const files = useDemoStore((s) => s.files);
  const setFiles = useDemoStore((set) => (newFiles: typeof files) => set({ files: newFiles }));

  function exportProject() {
    try {
      const payload = { version: 1, files };
      const json = JSON.stringify(payload, null, 2);
      // On web, trigger download; on native, copy to clipboard or show dialog
      if (Platform.OS === 'web') {
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'kodmod-project.json';
        a.click();
        URL.revokeObjectURL(url);
      } else {
        Alert.alert('Export JSON', json.slice(0, 1000) + (json.length > 1000 ? '\n... (truncated)' : ''));
      }
      logger.info('Project exported', { fileCount: Object.keys(files).length });
    } catch (error) {
      logger.error('Export failed', { error: String(error) });
    }
  }

  function importProject() {
    if (Platform.OS === 'web') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/json';
      input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) return;
        if (file.size > MAX_IMPORT_SIZE) {
          Alert.alert('Import error', 'File too large. Max 256KB.');
          return;
        }
        const text = await file.text();
        handleImportText(text);
      };
      input.click();
    } else {
      Alert.prompt?.('Paste project JSON', '', [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Import',
          onPress: (value) => value && handleImportText(value),
        },
      ]);
    }
  }

  function handleImportText(text: string) {
    try {
      if (text.length > MAX_IMPORT_SIZE) {
        Alert.alert('Import error', 'Input too large.');
        return;
      }
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || data.version !== 1 || typeof data.files !== 'object') {
        Alert.alert('Import error', 'Invalid project file format.');
        return;
      }
      const newFiles: typeof files = {} as typeof files;
      for (const [name, file] of Object.entries<any>(data.files)) {
        if (!name || typeof name !== 'string') continue;
        if (!file || typeof file !== 'object') continue;
        const content = String(file.content ?? '');
        const language = file.language === 'html' || file.language === 'css' || file.language === 'javascript' ? file.language : 'javascript';
        newFiles[name as keyof typeof files] = { name, content, language } as any;
      }
      setFiles(newFiles);
      logger.info('Project imported', { fileCount: Object.keys(newFiles).length });
    } catch (error) {
      logger.error('Import failed', { error: String(error) });
      Alert.alert('Import error', 'Failed to parse or validate project JSON.');
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={exportProject} accessibilityRole="button" accessibilityLabel="Export project">
        <Text style={styles.btnTextPrimary}>Export</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.btnOutline]} onPress={importProject} accessibilityRole="button" accessibilityLabel="Import project">
        <Text style={styles.btnText}>Import</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
  },
  btnPrimary: {
    backgroundColor: 'rgba(30,111,255,0.9)',
  },
  btnOutline: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    backgroundColor: 'transparent',
  },
  btnTextPrimary: {
    color: '#fff',
    fontWeight: '600',
  },
  btnText: {
    color: '#333',
  },
}); 