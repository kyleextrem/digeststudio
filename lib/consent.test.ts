import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { parseConsent, serializeConsent } from './consent';

describe('consent cookie', () => {
  it('parses analytics and advertising choices', () => {
    assert.deepEqual(parseConsent('1:1:0:1796630000'), { analytics: true, advertising: false });
    assert.deepEqual(parseConsent('1:0:1:1796630000'), { analytics: false, advertising: true });
    assert.equal(parseConsent('invalid'), null);
  });

  it('serialises a stored choice', () => {
    assert.equal(
      serializeConsent({ analytics: true, advertising: false }, new Date(1796630000 * 1000)),
      '1:1:0:1796630000',
    );
  });
});
