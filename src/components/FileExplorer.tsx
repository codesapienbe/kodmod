import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React, { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const logger = createComponentLogger('FileExplorer');

export function FileExplorer() {
  const files = useDemoStore((s) => s.files);
  const fileOrder = useDemoStore((s) => s.fileOrder);
  const activeFile = useDemoStore((s) => s.activeFile);
  const switchFile = useDemoStore((s) => s.switchFile);
  const reorderFile = useDemoStore((s) => s.reorderFile);

  const [showAll, setShowAll] = useState(false);

  const orderedFilenames = fileOrder as string[];

  function move(idx: number, dir: -1 | 1) {
    const to = idx + dir;
    if (to < 0 || to >= orderedFilenames.length) return;
    reorderFile(idx, to);
  }

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        accessibilityRole="tablist"
      >
        {orderedFilenames.map((filename, idx) => {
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
              {...(Platform.OS === 'web'
                ? ({ draggable: true, onDragStart: (e: any) => e.dataTransfer.setData('text/plain', String(idx)), onDragOver: (e: any) => e.preventDefault(), onDrop: (e: any) => { const from = Number(e.dataTransfer.getData('text/plain')); reorderFile(from, idx); } } as any)
                : {})}
            >
              <Text style={[styles.itemText, isActive && styles.itemTextActive]}>{filename}</Text>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity onPress={() => setShowAll((v) => !v)} style={styles.moreBtn} accessibilityRole="button" accessibilityLabel="Toggle all files">
          <Text style={styles.moreText}>{showAll ? 'Hide' : 'All files'}</Text>
        </TouchableOpacity>
      </ScrollView>

      {showAll && (
        <View style={styles.allList}>
          {orderedFilenames.map((filename, idx) => (
            <View key={`all-${filename}`} style={styles.allRow}>
              <TouchableOpacity onPress={() => switchFile(filename as keyof typeof files)} accessibilityRole="button" accessibilityLabel={`Open ${filename}`}>
                <Text style={styles.allText}>{filename}</Text>
              </TouchableOpacity>
              <View style={styles.reorderBtns}>
                <TouchableOpacity onPress={() => move(idx, -1)} style={styles.reorderBtn} accessibilityRole="button" accessibilityLabel={`Move ${filename} left`}>
                  <Text>{'←'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => move(idx, 1)} style={styles.reorderBtn} accessibilityRole="button" accessibilityLabel={`Move ${filename} right`}>
                  <Text>{'→'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}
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
    alignItems: 'center',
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
  moreBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(127,127,127,0.15)',
  },
  moreText: {
    fontWeight: '600',
  },
  allList: {
    marginTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ccc',
    paddingTop: 8,
    gap: 6,
  },
  allRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  allText: {
    fontSize: 14,
  },
  reorderBtns: {
    flexDirection: 'row',
    gap: 6,
  },
  reorderBtn: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(127,127,127,0.15)',
  },
}); 