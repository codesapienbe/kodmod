export type DemoLanguage = 'html' | 'javascript' | 'css';

export interface DemoFile {
  name: string;
  language: DemoLanguage;
  content: string;
}

export interface FileMap {
  [filename: string]: DemoFile;
} 