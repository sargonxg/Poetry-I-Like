#!/usr/bin/env node
import {spawnSync} from 'node:child_process';
import {access, readFile, stat} from 'node:fs/promises';

const run=spawnSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit'});
if(run.status!==0)process.exit(run.status??1);

const html=await readFile('dist/index.html','utf8');
const required=[
  'Poetry I Like',
  'The reading room',
  'Skip to the poem',
  'Poetry library',
  'role="status"',
  'Make room to read',
  'Your library'
];
for(const needle of required){
  if(!html.includes(needle)){
    console.error('smoke: missing string in dist/index.html:', needle);
    process.exit(1);
  }
}

for(const path of ['dist/index.html','dist/_headers','dist/data/poems.json','dist/404.html']){
  await access(path);
}
const info=await stat('dist/index.html');
if(info.size<100_000){
  console.error('smoke: dist/index.html unexpectedly small');
  process.exit(1);
}

const headers=await readFile('dist/_headers','utf8');
if(!headers.includes('Content-Security-Policy:')||headers.includes('unsafe-inline')){
  console.error('smoke: unexpected CSP headers');
  process.exit(1);
}

if(/\/\*__(STYLE|DATA|SCRIPT|FOREST|GUIDES)__\*\//.test(html)){
  console.error('smoke: unexpanded build placeholders remain');
  process.exit(1);
}

console.log('smoke ok: dist built with reading room, library dialog and CSP headers');
