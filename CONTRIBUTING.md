# Contributing to Aegis Vaults

Thank you for helping build institutional security on Soroban.

## Contribution Workflow

### 1. Branch Naming Convention
Please follow this strict convention:
* `feat/[issue-number]-short-description` (e.g., `feat/12-add-freighter-auth`)
* `fix/[issue-number]-short-description`
* `docs/readme-updates`

### 2. Validation
Before opening a PR, you MUST run:
```bash
npm run build
```
Ensure all Next.js and Rust builds pass without warnings.

### 3. Pull Request Template
Please copy this into your PR description:
```markdown
### Description
[Describe your changes. Include context on why this implementation was chosen.]

### Fixes Issue
Fixes #[Issue Number]

### Affected Files
* `path/to/file1`
* `path/to/file2`

### Testing Instructions
1. Run `npm run build`
2. [Add specific UI or Contract testing steps]
```

