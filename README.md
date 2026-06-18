# CryptoVault Pro

CryptoVault Pro is a premium cryptocurrency investment and wallet management website built with Next.js, React, and Tailwind CSS.

## Access Locally

From the project folder:

```bash
cd C:\Users\user\Documents\CryptoWallet
```

Install dependencies:

```bash
npm install
```

Or, if you use Corepack/pnpm:

```bash
corepack enable
corepack pnpm install
```

Start the local development server:

```bash
npm run dev
```

Open the website in your browser:

```text
http://127.0.0.1:3000
```

If port `3000` is already in use, run Next.js on another port:

```bash
npx next dev --hostname 127.0.0.1 --port 3001
```

Then open:

```text
http://127.0.0.1:3001
```

## Useful Commands

Run TypeScript checks:

```bash
npm run typecheck
```

Create a production build:

```bash
npm run build
```

Start the production server after building:

```bash
npm run start
```

## Host On Vercel

Vercel is the simplest hosting option for a Next.js website.

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com](https://vercel.com).
3. Create a new project and import the repository.
4. Keep the default framework preset as `Next.js`.
5. Use these defaults:
   - Build command: `npm run build`
   - Install command: `npm install`
   - Output directory: leave empty
6. Deploy.

After deployment, Vercel will give you a live website URL.

## Host On A Node Server Or VPS

Use this option for a VPS, cloud server, or any Node.js hosting platform.

Recommended runtime:

```text
Node.js 20 LTS or 22 LTS
```

On the server:

```bash
git clone <your-repository-url>
cd CryptoWallet
npm install
npm run build
npm run start
```

By default, the production server uses port `3000`. Put it behind a reverse proxy such as Nginx, Caddy, or Apache for HTTPS and your domain.

Example Nginx proxy target:

```text
http://127.0.0.1:3000
```

## Environment Variables

This current prototype does not require environment variables.

When real backend features are connected, add variables such as:

```env
DATABASE_URL=
REDIS_URL=
JWT_SECRET=
NEXT_PUBLIC_APP_URL=
```

Never commit real secrets to Git.

## Notes

This is a web application, not a desktop or Android app. The local website entry point is always a browser URL, such as `http://127.0.0.1:3000`.
