import { createComponentLogger } from '@/src/lib/logger';
import { useDemoStore } from '@/src/store/demoStore';
import React, { useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

const logger = createComponentLogger('SyntaxPanel');

interface Issue {
  file: string;
  message: string;
  line?: number;
  column?: number;
}

function validateJavaScript(source: string, filename: string): Issue[] {
  try {
    // Use Function constructor for quick syntax check without execution
    // Note: We only check syntax; execution is not performed.
    // Wrap in try/catch at callsite.

    new Function(source);
    return [];
  } catch (error) {
    const message = String(error);
    // Attempt to extract line/column from error string if present
    const match = message.match(/<anonymous>:(\d+):(\d+)/);
    const line = match ? Number(match[1]) : undefined;
    const column = match ? Number(match[2]) : undefined;
    return [{ file: filename, message, line, column }];
  }
}

function validateHtml(source: string, filename: string): Issue[] {
  const issues: Issue[] = [];
  if (!source.toLowerCase().includes('<!doctype html')) {
    issues.push({ file: filename, message: 'Missing <!doctype html> declaration' });
  }
  if (!source.toLowerCase().includes('</body>') || !source.toLowerCase().includes('</html>')) {
    issues.push({ file: filename, message: 'Missing closing </body> or </html> tag' });
  }
  return issues;
}

function validateCss(source: string, filename: string): Issue[] {
  const issues: Issue[] = [];
  // Minimal sanity checks
  const unmatchedBraces = (source.match(/\{/g)?.length || 0) !== (source.match(/\}/g)?.length || 0);
  if (unmatchedBraces) {
    issues.push({ file: filename, message: 'Unmatched { } braces detected' });
  }
  return issues;
}

export function SyntaxPanel() {
  const files = useDemoStore((s) => s.files);

  const issues = useMemo<Issue[]>(() => {
    const result: Issue[] = [];
    try {
      const js = files['app.js']?.content ?? '';
      result.push(...validateJavaScript(js, 'app.js'));
    } catch (error) {
      logger.error('JavaScript validation failed', { error: String(error) });
    }
    try {
      const html = files['index.html']?.content ?? '';
      result.push(...validateHtml(html, 'index.html'));
    } catch (error) {
      logger.error('HTML validation failed', { error: String(error) });
    }
    try {
      const css = files['styles.css']?.content ?? '';
      result.push(...validateCss(css, 'styles.css'));
    } catch (error) {
      logger.error('CSS validation failed', { error: String(error) });
    }
    return result;
  }, [files]);

  useEffect(() => {
    logger.debug('Syntax issues recomputed', { count: issues.length });
  }, [issues.length]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Syntax</Text>
      {issues.length === 0 ? (
        <Text style={styles.ok}>No syntax issues</Text>
      ) : (
        issues.map((it, idx) => (
          <Text key={`${it.file}-${idx}`} style={styles.issue}>
            {it.file}: {it.message}
            {typeof it.line === 'number' && typeof it.column === 'number' ? ` (line ${it.line}, col ${it.column})` : ''}
          </Text>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  title: {
    fontWeight: '600',
    marginBottom: 6,
  },
  ok: {
    color: '#2e7d32',
  },
  issue: {
    color: '#b71c1c',
    marginBottom: 4,
  },
}); 