import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const logger = createComponentLogger('FileActionsBar');

export function FileActionsBar() {
  const files = useDemoStore((s) => s.files);
  const activeFile = useDemoStore((s) => s.activeFile);
  const createFile = useDemoStore((s) => s.createFile);
  const deleteFile = useDemoStore((s) => s.deleteFile);

  const [isCreating, setIsCreating] = useState(false);
  const [newFilename, setNewFilename] = useState('');

  function handleCreate() {
    const name = newFilename.trim();
    if (!name) {
      logger.warn('Create attempted with empty filename');
      return;
    }
    createFile(name);
    setNewFilename('');
    setIsCreating(false);
  }

  function handleDelete() {
    if (Object.keys(files).length <= 1) {
      logger.warn('Delete prevented; only one file present');
      return;
    }
    Alert.alert('Delete file', `Are you sure you want to delete ${activeFile}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteFile(activeFile),
      },
    ]);
  }

  return (
    <View style={styles.container}>
      {isCreating ? (
        <View style={styles.row}>
          <TextInput
            value={newFilename}
            onChangeText={setNewFilename}
            placeholder="e.g. utils.js"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
            accessibilityLabel="New filename"
          />
          <TouchableOpacity onPress={handleCreate} style={[styles.btn, styles.btnPrimary]} accessibilityRole="button" accessibilityLabel="Create file">
            <Text style={styles.btnTextPrimary}>Create</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setIsCreating(false); setNewFilename(''); }} style={[styles.btn, styles.btnOutline]} accessibilityRole="button" accessibilityLabel="Cancel create">
            <Text style={styles.btnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.row}>
          <TouchableOpacity onPress={() => setIsCreating(true)} style={[styles.btn, styles.btnPrimary]} accessibilityRole="button" accessibilityLabel="New file">
            <Text style={styles.btnTextPrimary}>New</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={[styles.btn, styles.btnDestructive]} accessibilityRole="button" accessibilityLabel="Delete file">
            <Text style={styles.btnTextPrimary}>Delete</Text>
          </TouchableOpacity>
        </View>
      )}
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
  btnDestructive: {
    backgroundColor: 'rgba(192, 21, 47, 0.9)',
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