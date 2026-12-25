# Proof of concept: verification gate (patch-coordinator)

Requires Node.js 22.

    npm install
    npx playwright install chromium
    npm test            # 4 tests: T-FR-4, T-FR-8, T-FR-9, T-FR-10
    npm run experiment  # decision table, 10 patches x 3 runs
