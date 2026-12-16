# Catch a stale Node.js test command before an AI coding session

An agent follows the test instructions in `AGENTS.md`. What happens if
a script has been renamed? This tiny cart example shows how [Founder Repo Check](https://github.com/suppelabs/founder-repo-os-community)
flags the mismatch without executing repository code.

## Run the cart tests

Use Node.js 18+ and npm. No project dependencies are required.

```sh
npm test
```

Expect two passing cases. An empty cart costs zero cents, and items priced at
125 and 99 cents total 224 cents.

## Reproduce the review

Use Node.js 18+, Git and a local checkout of Founder Repo Check v0.3.0.
From this directory, point the verifier at the checker's entry file.

```sh
node verify.cjs ../founder-repo-os-community/bin/check.js
```

The verifier creates two snapshots in a temporary Git repository. The only
difference is the command in the agent instructions. Your working tree stays intact.

| Snapshot | Instruction | Expected `agent-commands` result |
| --- | --- | --- |
| Before | npm run smoke | fail |
| After | npm test | pass |

Inspect `package.json` to confirm the test script exists.
A passing static check establishes that the command target exists. Only the
test run checks the cart calculation. Other missing guardrails may still
appear in a full report.

[Explore Founder Repo OS](https://www.founderrepoos.com/) for guided setup and review.
