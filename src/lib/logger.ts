type LogLevel = 'ERROR' | 'WARN' | 'INFO' | 'DEBUG';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  component: string;
  message: string;
  correlation_id?: string;
  user_id?: string;
  request_id?: string;
  meta?: Record<string, unknown>;
}

const SENSITIVE_KEYS = new Set(['password', 'token', 'authorization', 'cookie', 'set-cookie', 'apiKey', 'secret']);

function sanitizeMeta(meta: Record<string, unknown> | undefined): Record<string, unknown> | undefined {
  if (!meta) return undefined;
  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(meta)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      sanitized[key] = '[REDACTED]';
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

export function log(level: LogLevel, component: string, message: string, meta?: Record<string, unknown>): void {
  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    component,
    message,
    meta: sanitizeMeta(meta),
  };

  // In a production app, this could be sent to a backend or persisted to a file.
  // For now, output to console in a machine-readable format that can be collected into application.log.
  if (level === 'ERROR') {
    console.error(JSON.stringify(entry));
  } else if (level === 'WARN') {
    console.warn(JSON.stringify(entry));
  } else {
    console.log(JSON.stringify(entry));
  }
}

export function createComponentLogger(component: string) {
  return {
    error: (message: string, meta?: Record<string, unknown>) => log('ERROR', component, message, meta),
    warn: (message: string, meta?: Record<string, unknown>) => log('WARN', component, message, meta),
    info: (message: string, meta?: Record<string, unknown>) => log('INFO', component, message, meta),
    debug: (message: string, meta?: Record<string, unknown>) => log('DEBUG', component, message, meta),
  };
} 