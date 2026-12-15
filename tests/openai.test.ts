import { test } from 'node:test'
import assert from 'node:assert/strict'
import { connection, normalizeBase } from '../src/ai/protocol'
import { payload, readAnswer } from '../server/openai'
import { query, patch } from '../server/sceneEdit'

const config = connection({
  baseURL: 'https://example.org/prefix/v1/',
  protocol: 'chat',
  model: '  visual-1 ',
  apiKey: '  secret-value ',
})
const input = query({ request: '增加一个球', selected: 'block', source: 'block = box(1,1,1)' })
const edit = { summary: '添加球', edits: [{ find: '', replace: 'ball = sphere(1)' }] }
test('OpenAI-compatible URLs normalize common prefixes and keep credentials separate', () => {
  assert.equal(config.baseURL, 'https://example.org/prefix/v1')
  assert.equal(config.model, 'visual-1')
  assert.equal(config.apiKey, 'secret-value')
  for (const [base, url] of [
    ['https://example.org', 'https://example.org/v1'],
    ['http://127.0.0.1:1234/v1/chat/completions', 'http://127.0.0.1:1234/v1'],
    ['http://localhost:11434/v1/responses/', 'http://localhost:11434/v1'],
    ['http://[::1]:8000/api/openai', 'http://[::1]:8000/api/openai'],
    ['http://192.168.0.3:9191/v1/models', 'http://192.168.0.3:9191/v1'],
  ])
    assert.equal(normalizeBase(base), url)
  for (const url of [
    'file:///var/x',
    'http://127.example.org',
    'http://10.example.org',
    'http://remote.example.org',
    'https://foo:secret@example.org',
    'https://example.org/v1?key=x',
    'https://example.org#bad',
    'invalid',
  ])
    assert.throws(() => normalizeBase(url))
  for (const invalid of [
    { model: '' },
    { apiKey: 'raw\r\nheader' },
    { protocol: 'unknown' },
    { baseURL: '' },
  ])
    assert.throws(() => connection({ ...config, ...invalid }))
})
test('both protocols isolate API keys, user data, model and Sculta instructions', async () => {
  const body = await payload(config, input)
  assert.equal(body.model, 'visual-1')
  assert.equal(body.messages?.[0].role, 'system')
  assert.equal(typeof body.messages?.[1].content, 'string')
  assert.ok(!JSON.stringify(body).includes(config.apiKey))
  const sample = { ...input, images: ['data:image/jpeg;base64,abc', 'data:image/jpeg;base64,def'] }
  const chat = await payload(config, sample)
  const answer = await payload({ ...config, protocol: 'responses' }, sample)
  assert.ok(!JSON.stringify(answer).includes(config.apiKey))
  assert.equal(answer.store, false)
  assert.deepEqual(
    answer.input?.[0].content.slice(1),
    sample.images.map((image_url) => ({ type: 'input_image', image_url, detail: 'auto' })),
  )
  assert.deepEqual(
    (chat.messages?.[1].content as unknown[]).slice(1),
    sample.images.map((url) => ({ type: 'image_url', image_url: { url } })),
  )
  assert.ok(!JSON.stringify(answer.input?.[0].content[0]).includes('base64'))
  assert.ok(!JSON.stringify(chat.messages?.[0]).includes('base64'))
})
test('strictly parses fenced or structured model responses and rejects unsafe edits', () => {
  const text = JSON.stringify(edit)
  for (const value of [
    readAnswer({ choices: [{ message: { content: '```json\n' + text + '\n```' } }] }, 'chat'),
    readAnswer({ choices: [{ message: { content: [{ type: 'text', text }] } }] }, 'chat'),
    readAnswer(
      { output: [{ type: 'reasoning' }, { type: 'message', content: [{ type: 'output_text', text }] }] },
      'responses',
    ),
    readAnswer({ output_text: text }, 'responses'),
  ])
    assert.equal(patch(input.source, value).source, input.source + '\nball = sphere(1)\n')
  for (const output of [{ status: 'incomplete', output_text: text }, { output_text: 'bad' }, {}])
    assert.throws(() => readAnswer(output, 'responses'))
  assert.throws(() =>
    readAnswer({ choices: [{ finish_reason: 'length', message: { content: text } }] }, 'chat'),
  )
  assert.throws(() =>
    patch(input.source, { summary: '', edits: [{ find: 'unknown', replace: 'broken' }] }),
  )
})
test('attachments must come from the local raster pipeline', () => {
  for (const images of [
    'bad',
    Array(5).fill('x'),
    ['https://example.org/image'],
    ['data:image/jpeg;base64,AAAA'],
    ['data:image/svg+xml;base64,AAAA'],
  ])
    assert.throws(() => query({ ...input, images }))
  assert.throws(() => query({ ...input, source: ' '.repeat(300001) }))
})
