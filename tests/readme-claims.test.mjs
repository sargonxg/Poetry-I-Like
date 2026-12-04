import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const poems=JSON.parse(await readFile(new URL('../data/poems.json',import.meta.url),'utf8'));
const readme=await readFile(new URL('../README.md',import.meta.url),'utf8');

test('README numeric claims match collection data',()=>{
  const full=poems.filter(item=>item.kind==='poem'&&item.rights?.mode==='public-domain');
  const reading=poems.filter(item=>item.kind==='reading');
  const poets=new Set(full.map(item=>item.poet));
  const originals={
    it:full.filter(item=>item.language==='it').length,
    fr:full.filter(item=>item.language==='fr').length,
    pl:full.filter(item=>item.language==='pl').length
  };
  assert.equal(full.length,145);
  assert.equal(poets.size,126);
  assert.equal(reading.length,9);
  assert.equal(originals.it,10);
  assert.equal(originals.fr,10);
  assert.equal(originals.pl,10);
  assert.match(readme,/145 complete poems by 126 poets/);
  assert.match(readme,/10\s+Italian,\s+10 French and 10 Polish originals/);
});
