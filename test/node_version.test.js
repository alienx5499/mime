import assert from 'assert';
import { describe, it } from 'node:test';
import {
  MIN_NODE_MAJOR,
  nodeVersionError,
} from '../dist/scripts/node_version.js';

describe('nodeVersionError()', () => {
  it('requires Node 24', () => {
    assert.equal(MIN_NODE_MAJOR, 24);
  });

  it('accepts Node 24 and newer', () => {
    assert.equal(nodeVersionError('24.0.0'), null);
    assert.equal(nodeVersionError('26.1.2'), null);
  });

  it('rejects older versions', () => {
    for (const version of ['18.20.4', '20.11.0', '22.5.1', '23.9.0']) {
      const message = nodeVersionError(version);
      assert.match(message, /Node 24\+ is required/);
      assert.match(message, new RegExp(version.replaceAll('.', '\\.')));
    }
  });

  it('honours a custom minimum', () => {
    assert.equal(nodeVersionError('20.0.0', 20), null);
    assert.match(nodeVersionError('20.0.0', 22), /Node 22\+/);
  });
});
