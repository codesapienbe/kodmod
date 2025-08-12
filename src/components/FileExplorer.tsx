import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const logger = createComponentLogger('FileExplorer');

export function FileExplorer() {
  const files = useDemoStore((s) => s.files);
  const activeFile = useDemoStore((s) => s.activeFile);
  const switchFile = useDemoStore((s) => s.switchFile);

  const orderedFilenames = Object.keys(files).sort();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        accessibilityRole="tablist"
      >
        {orderedFilenames.map((filename) => {
          const isActive = filename === activeFile;
          return (
            <TouchableOpacity
              key={filename}
              onPress={() => {
                switchFile(filename as keyof typeof files);
                logger.info('File selected', { filename });
              }}
              style={[styles.item, isActive && styles.itemActive]}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`Open ${filename}`}
            >
              <Text style={[styles.itemText, isActive && styles.itemTextActive]}>{filename}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  scrollContent: {
    gap: 8,
  },
  item: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(127,127,127,0.15)',
  },
  itemActive: {
    backgroundColor: 'rgba(30,111,255,0.9)',
  },
  itemText: {
    color: '#999',
  },
  itemTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
}); 