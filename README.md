# Chisaa – Discord Bot Support Site

Chisaa is a caring, girlfriend-vibe Discord bot created by **ZenithByte Group** and supported by **ModuLoad**.  
This repository contains the **public website** for Chisaa, including:

- A modern dark landing page introducing the bot.
- A dedicated **Terms of Service** page.
- A dedicated **Privacy Policy** page suitable for Discord's application verification.

The website is built with **Next.js (App Router)**, **Tailwind CSS v4**, and **lucide-react** icons.

## Features

- Separate, easy-to-read **Terms of Service** and **Privacy Policy** pages.
- Fully responsive layout that looks good on desktop and mobile.
- Deployed on Vercel for fast, globally distributed hosting.
- Iconography powered by `lucide-react`.

> This project is **only** for the support / legal website of Chisaa, not the bot source code itself.

## Tech Stack

- [Next.js](https://nextjs.org/) – React framework with App Router.
- [Tailwind CSS v4](https://tailwindcss.com/) – utility-first styling.
- [`@tailwindcss/typography`](https://tailwindcss.com/docs/typography-plugin) – for better legal text layout.
- [`lucide-react`](https://lucide.dev/) – modern SVG icon set.
- [Vercel](https://vercel.com/) – hosting and deployment platform.

## Getting Started

### Prerequisites

- Node.js 18+  
- npm, pnpm, or yarn (examples below use **npm**)

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/chisaa-support-site.git
cd chisaa-support-site
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Then open:

- `http://localhost:3000` → landing page (Home / Features / About)
- `http://localhost:3000/terms` → Terms of Service
- `http://localhost:3000/privacy` → Privacy Policy

The app uses the **App Router** with the following structure:

```txt
src/
  app/
    layout.tsx       # Root layout and metadata
    page.tsx         # Landing page (Home / Features / About)
    terms/
      page.tsx       # Terms of Service
    privacy/
      page.tsx       # Privacy Policy
  components/
    shell.tsx        # Main shell with header & footer
    legal-page-shell.tsx  # Shell dedicated to legal pages
```

### Environment Variables

The support site itself does not require sensitive environment variables.  
However, you may want to configure:

- The **OAuth2 invite link** for Chisaa in `src/app/page.tsx`:

```tsx
<Link
  href="https://discord.com/oauth2/authorize?client_id=YOUR_CLIENT_ID"
  ...
>
  Invite Chisaa
</Link>
```

Replace `YOUR_CLIENT_ID` with the actual application client ID from the Discord Developer Portal.

### Building

To create a production build:

```bash
npm run build
npm run start
```

### Deployment

The project is optimized for deployment on **Vercel**:

- Import the repository into your Vercel account.
- Use the default **Next.js** settings.
- No special build hooks or environment variables are required for the static legal pages.

For more details, see Vercel's Next.js deployment docs [web:53].

## Legal Pages

This project includes:

- `/terms` – Terms of Service for using Chisaa.
- `/privacy` – Privacy Policy describing what data the bot may receive and how it is used.

These pages are written to be human-readable and to support Discord's **bot verification** requirements by clearly explaining the scope of the bot, data usage, and responsibilities [web:48][web:89][web:92].

> This content is provided as a general template and **does not constitute legal advice**.  
> Please review and adapt it according to how your bot actually works.

## Contributing

This project is primarily maintained for the Chisaa bot ecosystem.  
If you notice a typo, UI bug, or have a small enhancement, feel free to open:

- an **Issue**, or
- a **Pull Request** with a clear description of the change.

Please keep contributions focused on clarity, accessibility, and stability.

## Contact

For questions about Chisaa or this website, you can reach:

- Through the official support Discord server (if available).
- Or via email: `YOUR_CONTACT_EMAIL_HERE`

Please do **not** share tokens, passwords, or other sensitive credentials in support messages.

## License

This project is licensed under the **MIT License** – see the [`LICENSE`](./LICENSE) file for details.