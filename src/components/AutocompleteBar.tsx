import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const logger = createComponentLogger('AutocompleteBar');

type InsertHandler = (snippet: string) => void;

function getSuggestions(language: 'html' | 'css' | 'javascript', query: string): string[] {
  const q = query.toLowerCase();
  if (language === 'javascript') {
    const js = ['function ', 'const ', 'let ', 'console.log()', 'document.getElementById()', 'addEventListener'];
    return js.filter((s) => s.toLowerCase().includes(q)).slice(0, 6);
  }
  if (language === 'css') {
    const css = ['display: flex;', 'justify-content: center;', 'align-items: center;', 'color: ', 'background: '];
    return css.filter((s) => s.toLowerCase().includes(q)).slice(0, 6);
  }
  const html = ['<div></div>', '<button></button>', '<script></script>', '<style></style>', '<link rel="stylesheet" href="">'];
  return html.filter((s) => s.toLowerCase().includes(q)).slice(0, 6);
}

export function AutocompleteBar({ onInsert }: { onInsert: InsertHandler }) {
  const activeFile = useDemoStore((s) => s.activeFile);
  const file = useDemoStore((s) => s.files[s.activeFile]);

  const [filter, setFilter] = useState('');

  const suggestions = useMemo(() => getSuggestions(file.language, filter), [file.language, filter]);

  function handleInsert(snippet: string) {
    onInsert(snippet);
    logger.info('Snippet inserted', { snippetPreview: snippet.slice(0, 20), filename: String(activeFile) });
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {suggestions.map((s) => (
          <TouchableOpacity key={s} onPress={() => handleInsert(s)} style={styles.item} accessibilityRole="button" accessibilityLabel={`Insert ${s}`}>
            <Text style={styles.text}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  item: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(127,127,127,0.15)',
  },
  text: {
    fontSize: 12,
  },
}); 