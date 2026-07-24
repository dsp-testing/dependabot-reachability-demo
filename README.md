# dependabot-reachability-demo

Live test target for the Dependabot reachability CLI
([github/dependabot-reachability-cli](https://github.com/github/dependabot-reachability-cli)).

Minimal first-party app with two vulnerable direct dependencies, chosen to
exercise both non-trivial phase-2 verdicts:

- `minimatch@3.0.4` (GHSA-3ppc-4f35-3m26) - first-party code calls
  `minimatch.braceExpand` through a shared helper from two entry points, so it is
  **reachable** (a fully resolved call path).
- `cookie@0.4.1` (GHSA-pxg6-pf52-xh8x) - first-party code calls cookie via a
  computed member (`cookie[method](value)`), which CodeQL cannot resolve, so the
  vulnerable `cookie.parse` is only **potentially_reachable** (the call path has a
  hole).

Dependabot alerts are enabled so the reachability workflow can fetch real alerts
for these two advisories. `node_modules` is not committed - the CLI fetches the
scoped dependencies from the registry during the check.
