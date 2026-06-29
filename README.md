# community-health-doctor

[![CI](https://github.com/funnyhcat-dotcom/community-health-doctor/actions/workflows/ci.yml/badge.svg)](https://github.com/funnyhcat-dotcom/community-health-doctor/actions/workflows/ci.yml)
[![runtime](https://img.shields.io/badge/runtime-node%2018%2B-brightgreen)](https://nodejs.org/)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

`community-health-doctor` is a zero-dependency CLI that audits GitHub repository community health files.

It checks for:

- README
- LICENSE
- SECURITY.md
- CONTRIBUTING.md
- CODE_OF_CONDUCT.md
- CHANGELOG
- CODEOWNERS
- issue templates
- pull request template
- GitHub Actions workflows
- README quick start / usage hints
- package metadata basics
- strict-mode Dependabot and social-preview suggestions

## Quick start

```bash
npx community-health-doctor . --profile strict --fail-on-warning
```

## CLI

```text
community-health-doctor <repo-dir> [options]

Options:
  --profile <basic|strict>       Audit profile (default: basic)
  --format <text|json|markdown>  Output format (default: text)
  --fail-on-error                Exit non-zero when errors are found
  --fail-on-warning              Exit non-zero on warnings or errors
```

## Why people use it

GitHub visitors quickly judge whether a repository is maintained. Community health files make projects easier to use, contribute to, secure, and trust.

## Exit codes

- `0`: audit completed and passed selected failure mode
- `1`: audit completed but failed `--fail-on-error` or `--fail-on-warning`
- `2`: invalid CLI usage or unreadable path
