const test = require('node:test');
const assert = require('node:assert');
const { activeNames, needsUpdate } = require('../src/users');

const users = [
  { name: 'nora', active: true, client: '2.4.0' },
  { name: 'ivan', active: false, client: '1.9.3' },
  { name: 'aiko', active: true, client: '1.10.0' },
];

test('activeNames lists active users in order', () => {
  assert.deepStrictEqual(activeNames(users), ['aiko', 'nora']);
});

test('needsUpdate compares versions, not strings', () => {
  assert.deepStrictEqual(needsUpdate(users, '2.0.0'), ['ivan', 'aiko']);
});
