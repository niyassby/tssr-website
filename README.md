# TSSR Council Website

Public website of **TSSR Council** (Technical Study and Skill Research Council): https://tssrcouncil.com

Built with **Next.js 16 (App Router)**, React 19, Tailwind CSS 4 and shadcn/ui.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run audit:prod` | Security audit of production dependencies |

## Documentation

- [CLAUDE.md](CLAUDE.md): architecture, folder structure and conventions
- [docs/MIGRATION_REPORT.md](docs/MIGRATION_REPORT.md): React → Next.js migration report and verification
- [docs/MIGRATION_CHANGELOG.md](docs/MIGRATION_CHANGELOG.md): detailed changelog
- [docs/BUGS_AND_ISSUES.md](docs/BUGS_AND_ISSUES.md): bugs found (fixed and open)
- [docs/SECURITY_AUDIT.md](docs/SECURITY_AUDIT.md): dependency and code security review
