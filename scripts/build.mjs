import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// 某些 Windows 环境下系统临时目录清理会被安全软件拦截；统一使用项目内 .tmp 保证构建可复现。
const tmp = path.resolve('.tmp');
fs.mkdirSync(tmp, { recursive: true });
const viteBin = path.resolve('node_modules/vite/bin/vite.js');
const result = spawnSync(process.execPath, [viteBin, 'build', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env: { ...process.env, TMP: tmp, TEMP: tmp },
});
process.exit(result.status ?? 1);
