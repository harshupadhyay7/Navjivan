
# Contributing to Navjivan × LastPuff

Thank you for contributing to Navjivan × LastPuff! This guide outlines development standards and the contribution workflow.

---

## Development Philosophy & Code Quality

1. **Code Quality:** Keep the code readable, maintainable, and free of errors.
2. **TypeScript:** Use appropriate types and avoid unnecessary `any`.
3. **Design System:** Use tokens from `constants/theme.ts` and existing UI components where appropriate.
4. **Error Handling:** Handle API failures gracefully and provide suitable fallback states.

---

## Local Environment Setup

### 1. Repository Setup

```bash
git clone https://github.com/harshupadhyay7/Navjivan.git
cd Navjivan
```

### 2. Backend Server

```bash
cd lastpuff-backend/express-app
npm install
```

Configure your environment variables in `.env` using `.env.example` as a reference.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Mobile App

```bash
cd ../../lastpuff-frontend
npm install
npx expo start
```

---

## Pre-Commit Verification

### Frontend

```bash
cd lastpuff-frontend
npx tsc --noEmit
```

### Backend

```bash
cd ../lastpuff-backend/express-app
node --check server.js
```

---

## Branching & Pull Request Guidelines

- `feature/<feature-name>`: New features.
- `fix/<bug-name>`: Bug fixes.
- `docs/<doc-name>`: Documentation updates.

Submit pull requests against the `main` branch with a clear description of the changes.
