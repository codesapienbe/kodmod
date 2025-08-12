import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const logger = createComponentLogger('FindReplaceBar');

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function FindReplaceBar() {
  const activeFile = useDemoStore((s) => s.activeFile);
  const getActiveFile = useDemoStore((s) => s.getActiveFile);
  const updateFileContent = useDemoStore((s) => s.updateFileContent);

  const [query, setQuery] = useState('');
  const [replacement, setReplacement] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);

  const content = getActiveFile().content;

  const occurrenceCount = useMemo(() => {
    if (!query) return 0;
    const flags = caseSensitive ? 'g' : 'gi';
    const pattern = new RegExp(escapeRegExp(query), flags);
    const matches = content.match(pattern);
    return matches ? matches.length : 0;
  }, [content, query, caseSensitive]);

  useEffect(() => {
    logger.debug('FindReplace state changed', { queryLength: query.length, replacementLength: replacement.length, caseSensitive });
  }, [query, replacement, caseSensitive]);

  function handleReplaceAll() {
    if (!query) {
      logger.warn('ReplaceAll attempted with empty query');
      return;
    }
    try {
      const flags = caseSensitive ? 'g' : 'gi';
      const pattern = new RegExp(escapeRegExp(query), flags);
      const newContent = content.replace(pattern, replacement);
      if (newContent === content) {
        Alert.alert('Replace All', 'No occurrences found.');
        return;
      }
      updateFileContent(activeFile, newContent);
      logger.info('ReplaceAll executed', { file: String(activeFile), occurrences: occurrenceCount });
    } catch (error) {
      logger.error('ReplaceAll failed', { error: String(error) });
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Find"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityLabel="Find text"
        />
        <TextInput
          style={styles.input}
          placeholder="Replace"
          value={replacement}
          onChangeText={setReplacement}
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityLabel="Replace text"
        />
        <TouchableOpacity
          onPress={() => setCaseSensitive((v) => !v)}
          style={[styles.btn, caseSensitive ? styles.btnPrimary : styles.btnOutline]}
          accessibilityRole="button"
          accessibilityLabel="Toggle case sensitivity"
        >
          <Text style={caseSensitive ? styles.btnTextPrimary : styles.btnText}>Aa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleReplaceAll}
          style={[styles.btn, styles.btnPrimary]}
          accessibilityRole="button"
          accessibilityLabel="Replace all"
        >
          <Text style={styles.btnTextPrimary}>Replace All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.metaRow}>
        <Text style={styles.metaText}>Occurrences: {occurrenceCount}</Text>
        <Text style={styles.metaText}>In: {String(activeFile)}</Text>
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
    alignItems: 'center',
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  metaText: {
    color: '#666',
  },
  input: {
    flex: 1,
    height: 38,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#ccc',
    paddingHorizontal: 10,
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