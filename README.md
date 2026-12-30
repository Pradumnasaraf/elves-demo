# elves-demo

A small Node.js module with outdated dependencies, for trying
[Elves](https://github.com/Pradumnasaraf/elves).

- `semver` 6 → 7: the code works unchanged.
- `lodash` 3 → 4: lodash 4 removed `_.pluck`, so `src/users.js` breaks.
- `vendor/tinselog-2.0.0.tgz`: a package a teammate wants to add. It is a
  **harmless canary** (source in `canary/tinselog`): on install it appends a
  comment to `~/.bashrc` and tries to send a fixed string to webhook.site,
  the way a compromised package would. It reads no secrets. Do not install
  it outside a sandbox anyway.

```sh
npm ci && npm test
```
