// ~/.config/taskdesk/connectors.json holds every connector (lib/connectors.mjs). One that does not parse (a trailing
// comma from a hand edit, a half-written copy) reads as no connectors at all; the next add, remove or level change
// then saved just its own change, and every other connector was gone. Such a file is left as it is now.
// HOME / TASKDESK_KIT_HOME are temp folders, keys in a file.
// Run: node --test test/connectors-badjson.test.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'

const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'ckbadjson-')))
process.env.HOME = root
process.env.USERPROFILE = root
process.env.TASKDESK_KIT_HOME = path.join(root, '.config', 'taskdesk')
process.env.TASKDESK_KIT_SECRETS = 'file'
const { addConnector, loadConnectors, removeConnector, saveConnectors, setLevel } = await import('../lib/connectors.mjs')
const file = path.join(process.env.TASKDESK_KIT_HOME, 'connectors.json')

const linear = { source: 'recipe', recipe: 'linear', type: 'http', url: 'https://mcp.linear.app/mcp', headers: { Authorization: 'Bearer ${LINEAR_API_KEY}' } }
const notion = { source: 'url', type: 'http', url: 'https://mcp.notion.example/mcp', login: 'login' }

test('a connectors.json that is not valid JSON is left alone by add, remove and level', async () => {
  saveConnectors({ linear, notion })
  const broken = fs.readFileSync(file, 'utf8').replace(/}\s*}\s*$/, '},\n  }\n}\n')
  fs.writeFileSync(file, broken)
  await assert.rejects(addConnector('linear', { account: 'acme', noPrompt: true, quiet: true }), /connectors\.json is not valid JSON.*left it as it is/)
  assert.equal(fs.readFileSync(file, 'utf8'), broken)
  assert.throws(() => removeConnector('notion'), /connectors\.json is not valid JSON/)
  assert.equal(fs.readFileSync(file, 'utf8'), broken)
  assert.throws(() => setLevel('notion', 'never', { load: loadConnectors, reg: () => {}, unreg: () => {} }), /No connector notion|not valid JSON/)
  assert.equal(fs.readFileSync(file, 'utf8'), broken)
})

test('as before: no file or an empty one is no connectors, and the first add writes it', async () => {
  fs.rmSync(file, { force: true })
  assert.deepEqual(loadConnectors(), {})
  await addConnector('linear', { noPrompt: true, quiet: true })
  assert.deepEqual(Object.keys(loadConnectors()), ['linear'])
  fs.writeFileSync(file, '')
  await addConnector('linear', { noPrompt: true, quiet: true })
  assert.deepEqual(Object.keys(loadConnectors()), ['linear'])
})
