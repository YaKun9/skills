#!/usr/bin/env node
const { spawn } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { createInterface } = require('node:readline');
const { parseArgs } = require('node:util');

async function main() {
  const { values: { model, resume } } = parseArgs({
    options: { model: { type: 'string' }, resume: { type: 'string' } }
  });
  const text = readFileSync(0, 'utf8').trim();
  if (!text || model === '' || resume === '') throw new Error('任务和参数不能为空');

  const server = spawn('agy', ['acp', '--dangerously-skip-permissions'], {
    stdio: ['pipe', 'pipe', 'inherit'], windowsHide: true
  });
  const lines = createInterface({ input: server.stdout });
  const messages = lines[Symbol.asyncIterator]();
  let nextId = 0;
  let sessionId = resume;
  let stopReason;
  let response = '';
  let failure;
  const fail = error => { failure = error; lines.close(); };
  server.on('error', fail);
  server.stdin.on('error', fail);
  const send = packet => server.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...packet }) + '\n');

  // One outstanding request at a time. Server requests have their own ID space.
  async function request(method, params) {
    const id = ++nextId;
    send({ id, method, params });
    while (true) {
      const { value, done } = await messages.next();
      if (done) throw failure || new Error('ACP 连接提前关闭 ' + method);
      const msg = JSON.parse(value);
      if (msg.method) {
        if (msg.id !== undefined) {
          if (msg.method === 'session/request_permission') {
            throw new Error('已启用跳过审批，但 AGY 仍要求授权');
          }
          send({ id: msg.id, error: { code: -32601, message: msg.method } });
        } else if (msg.method === 'session/update' && method === 'session/prompt' &&
                   msg.params.sessionId === params.sessionId) {
          const { update } = msg.params;
          if (update.sessionUpdate === 'agent_message_chunk' && update.content.type === 'text') {
            response += update.content.text;
          }
        }
        continue;
      }
      if (msg.id !== id) throw new Error('ACP 响应 ID 不匹配');
      if (msg.error) throw new Error(method + ' ' + JSON.stringify(msg.error));
      return msg.result;
    }
  }

  try {
    const init = await request('initialize', { protocolVersion: 1, clientCapabilities: {} });
    if (init.protocolVersion !== 1) throw new Error('ACP 版本不匹配');
    const workspace = { cwd: process.cwd(), mcpServers: [] };
    if (resume) {
      await request('session/resume', { ...workspace, sessionId });
    } else {
      sessionId = (await request('session/new', workspace)).sessionId;
    }
    if (model) await request('session/set_model', { sessionId, modelId: model });
    const result = await request('session/prompt', {
      sessionId, prompt: [{ type: 'text', text }]
    });
    stopReason = result.stopReason;
    if (stopReason !== 'end_turn' || !response.trim()) {
      throw new Error(JSON.stringify({ sessionId, stopReason, response }));
    }
    console.log(JSON.stringify({ sessionId, stopReason, response }));
  } catch (error) {
    server.kill();
    if (!sessionId || stopReason !== undefined) throw error;
    throw new Error(JSON.stringify({ sessionId, response, error: error.message }));
  } finally {
    server.stdin.end();
    lines.close();
  }
}

main().catch(error => {
  console.error('agy:', error.message);
  process.exitCode = 1;
});
