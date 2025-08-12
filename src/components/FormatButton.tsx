import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const logger = createComponentLogger('FormatButton');

function formatJavaScript(source: string): string {
  // Minimal JS formatter: trim trailing spaces and normalize newlines
  return source
    .split('\n')
    .map((l) => l.replace(/\s+$/g, ''))
    .join('\n')
    .replace(/\r\n?/g, '\n');
}

function formatCss(source: string): string {
  return source
    .split('\n')
    .map((l) => l.replace(/\s+$/g, ''))
    .join('\n')
    .replace(/\r\n?/g, '\n');
}

function formatHtml(source: string): string {
  return source
    .split('\n')
    .map((l) => l.replace(/\s+$/g, ''))
    .join('\n')
    .replace(/\r\n?/g, '\n');
}

export function FormatButton() {
  const files = useDemoStore((s) => s.files);
  const activeFile = useDemoStore((s) => s.activeFile);
  const updateFileContent = useDemoStore((s) => s.updateFileContent);

  function onPress() {
    const file = files[activeFile];
    if (!file) return;
    try {
      let formatted = file.content;
      if (file.language === 'javascript') {
        formatted = formatJavaScript(formatted);
      } else if (file.language === 'css') {
        formatted = formatCss(formatted);
      } else if (file.language === 'html') {
        formatted = formatHtml(formatted);
      }
      updateFileContent(activeFile, formatted);
      logger.info('Formatted file', { filename: file.name, language: file.language });
    } catch (error) {
      logger.error('Format failed', { filename: file.name, error: String(error) });
    }
  }

  return (
    <TouchableOpacity style={styles.btn} onPress={onPress} accessibilityRole="button" accessibilityLabel="Format code">
      <Text style={styles.text}>Format</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    alignSelf: 'flex-start',
    marginHorizontal: 8,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(127,127,127,0.15)',
  },
  text: {
    fontWeight: '600',
  },
}); 