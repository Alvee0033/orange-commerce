This is a [Next.js](https://nextjs.org) ecommerce project for Orange Commerce.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Gemini CLI UI/UX Workflow

This repo now includes a lightweight Gemini CLI integration for UI/UX review and design iteration.
The wrapper defaults to `gemini-3.1-pro-preview`.

### 1. Install Gemini CLI

Use the official package:

```bash
npm install -g @google/gemini-cli
```

Or run it without a global install:

```bash
npx @google/gemini-cli
```

### 2. Authenticate

Choose one of these official options:

```bash
gemini
```

Then sign in with Google in the browser flow, or export an API key first:

```bash
export GEMINI_API_KEY="your_api_key"
```

### 3. Run the repo-aware UI commands

Interactive mode in the project root:

```bash
npm run gemini
```

Audit the frontend UI/UX:

```bash
npm run gemini:ui:audit
```

Get a homepage redesign plan:

```bash
npm run gemini:ui:home
```

Polish a component or page with extra context:

```bash
npm run gemini:ui:polish -- "Focus on app/page.tsx hero and product sections"
```

### 4. Repo context Gemini will use

- `GEMINI.md` gives Gemini CLI project-specific UI/UX instructions.
- `prompts/gemini-ui/` contains reusable review and redesign prompts.
- `scripts/gemini-ui.sh` wraps the CLI so the commands always run from this repo root.
- `GEMINI_MODEL` can override the default model when needed.

### Notes

- The CLI is configured as a design workflow helper, not an automatic editor.
- Review suggestions before applying them to the codebase.
- The prompt files are safe to customize as the visual direction evolves.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
