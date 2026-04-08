import fs from 'fs';
import path from 'path';

export function getTemplateContent(filename: string) {
  const filePath = path.join(process.cwd(), 'frontend-data-structure-templates', filename);
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (e) {
    return '// 未找到文件';
  }
}
