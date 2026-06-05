# TP ESLint + Git

## Description
Mise en place d'ESLint avec Git Hooks (Husky) et GitHub Actions pour automatiser la vérification du code JavaScript.

## Installation

```bash
npm install
```

## Scripts disponibles

```bash
npm run lint        # Vérifier le code
npm run lint:fix    # Corriger automatiquement
```

## Résultats ESLint

### Erreurs détectées sur app.js (avant correction)
- `2:1` warning — Unexpected console statement (no-console)
- `4:1` error — Expected indentation of 2 spaces but found 16 (indent)
- `4:17` warning — Unexpected console statement (no-console)
- `4:36` error — Missing semicolon (semi)
- `6:7` error — Missing semicolon (semi)

**5 problems (3 errors, 2 warnings)**

### Après correction automatique (`--fix`)
**2 problems (0 errors, 2 warnings)**

### Erreurs détectées sur utils.js (branche feature)
- `1:13` error — Missing semicolon (semi)
- `4:1` error — Expected indentation of 2 spaces (indent)
- `4:17` warning — Unexpected console statement (no-console)
- `4:34` error — Missing semicolon (semi)
- `6:13` error — Missing semicolon (semi)

**7 problems (4 errors, 3 warnings) → commit bloqué par Husky**

## Git Hooks (Husky)
Le hook `pre-commit` lance ESLint avant chaque commit. Si des erreurs sont détectées, le commit est bloqué.

## GitHub Actions
Le workflow `.github/workflows/lint.yml` lance automatiquement ESLint sur chaque push et pull request.