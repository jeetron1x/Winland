# Contributing to Winland

Thank you for your interest in improving **Winland**!

## Reporting Bugs & Requesting Features

- Use the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.yml) template for crashes, visual glitches, or unexpected behavior.
- Use the [Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml) template for new ideas or enhancements.

Please include your Windows version, Winland release version, and reproduction steps when filing a bug.

## Contributing to the Website

The public showcase site lives in `website/`:

```bash
cd website
npm ci
npm run dev
```

Before opening a pull request, make sure typechecking and the production build pass:

```bash
npm run typecheck
npm run build
```

## Pull Request Guidelines

- Keep changes focused and well-scoped.
- Describe what changed and how you verified it.
- Do not commit secrets, certificates, or local build artifacts.
