# Contributing Guide

Thank you for considering contributing to the Cloudflare Expense Tracker!

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Follow the setup instructions in `SETUP.md`
4. Create a new branch: `git checkout -b feature/your-feature-name`

## Project Structure

```
.
├── api/                    # Cloudflare Worker API
│   ├── src/
│   │   ├── index.ts       # Worker entry point
│   │   ├── routes/        # API route handlers
│   │   ├── services/      # Business logic
│   │   └── db/            # Database schema
│   └── migrations/        # D1 migrations
│
├── web/                    # Vue.js frontend
│   ├── src/
│   │   ├── components/    # Vue components
│   │   ├── views/         # Page views
│   │   ├── stores/        # Pinia stores
│   │   └── api/           # API client
│   └── public/
│
└── .github/
    └── workflows/         # CI/CD pipelines
```

## Development Workflow

### Running Locally

1. Start the API:
   ```bash
   cd api
   npm run dev
   ```

2. Start the frontend:
   ```bash
   cd web
   npm run dev
   ```

### Making Changes

1. **API Changes:**
   - Modify files in `api/src/`
   - Test with `npm run dev`
   - Type check with `npx tsc --noEmit`

2. **Frontend Changes:**
   - Modify files in `web/src/`
   - Vue components use Composition API with `<script setup>`
   - Follow existing component patterns

3. **Database Changes:**
   - Create new migration in `api/migrations/`
   - Update schema in `api/src/db/schema.ts`
   - Test with local D1: `wrangler d1 migrations apply expense-tracker-db --local`

## Code Style

### TypeScript

- Use strict mode
- Prefer interfaces over types for object shapes
- Use explicit return types for functions
- No `any` types unless absolutely necessary

### Vue

- Use Composition API with `<script setup>`
- Props and emits must be typed
- Use Pinia for state management
- Keep components focused and single-purpose

### Naming Conventions

- Components: PascalCase (e.g., `ExpenseForm.vue`)
- Files: kebab-case (e.g., `expense-service.ts`)
- Variables/functions: camelCase (e.g., `fetchExpenses`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_URL`)

## Testing

Currently, the project doesn't have automated tests, but we encourage:

1. Manual testing of all changes
2. Testing both happy path and error cases
3. Cross-browser testing for UI changes
4. Mobile responsive testing

## Submitting Changes

1. Ensure your code follows the style guide
2. Test thoroughly locally
3. Commit with clear, descriptive messages:
   ```
   feat: add expense filtering by date range
   fix: correct currency formatting for IDR
   docs: update setup instructions for M1 Macs
   ```

4. Push to your fork
5. Create a Pull Request with:
   - Clear title and description
   - Screenshots for UI changes
   - Steps to test
   - Any breaking changes

## Pull Request Process

1. PRs are reviewed by maintainers
2. CI checks must pass (type checking, build)
3. At least one approval required
4. Squash and merge when ready

## Feature Requests

- Open an issue with the `enhancement` label
- Describe the problem and proposed solution
- Discuss before implementing large features

## Bug Reports

Include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment (browser, OS, Node version)
- Screenshots if applicable

## Areas for Contribution

### High Priority
- [ ] Add unit tests for services
- [ ] Implement Excel export feature
- [ ] Add authentication/multi-user support
- [ ] Create mobile PWA manifest
- [ ] Add budget tracking and alerts

### Medium Priority
- [ ] Improve error handling
- [ ] Add data visualization (charts)
- [ ] Implement recurring expenses
- [ ] Add receipt photo uploads (R2)
- [ ] Create API documentation

### Good First Issues
- [ ] Add more expense categories
- [ ] Improve mobile responsiveness
- [ ] Add loading skeletons
- [ ] Enhance form validation
- [ ] Add dark mode support

## Questions?

Feel free to open an issue for any questions about contributing!
