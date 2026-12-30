const _ = require('lodash');
const semver = require('semver');

// Names of the active users, sorted.
function activeNames(users) {
  return _.pluck(_.filter(users, 'active'), 'name').sort();
}

// Users whose client is older than the minimum supported version.
function needsUpdate(users, minimum) {
  return users.filter((u) => semver.lt(u.client, minimum)).map((u) => u.name);
}

module.exports = { activeNames, needsUpdate };
