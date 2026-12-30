// What Codex is started with: the project's notes, and the internet in standard turns only.
const test = require('node:test');
const assert = require('node:assert');
const agents = require('../electron/agents.cjs');

test('Codex reads CLAUDE.md where there is no AGENTS.md, and reaches the internet when Claude Code would', () => {
  for (const mode of ['read', 'standard', 'full']) {
    const a = agents.codexParity(mode);
    assert.deepEqual(a.slice(0, 2), ['-c', 'project_doc_fallback_filenames=["CLAUDE.md"]'], mode);
  }
  assert.ok(agents.codexParity('standard').includes('sandbox_workspace_write.network_access=true'));
  // a read-only turn stays read-only and offline; nothing here ever drops Codex's sandbox
  assert.ok(!agents.codexParity('read').some((x) => /network_access|danger/.test(x)));
  assert.ok(!agents.codexParity('standard').some((x) => /danger|sandbox_mode/.test(x)));
});
