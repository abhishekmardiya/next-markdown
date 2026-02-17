# next-markdown

A Next.js portfolio and blog built with MDX.

## Tech Stack

- **Next.js 16** – React framework with App Router
- **MDX** – Markdown with JSX support for blog posts
- **Tailwind CSS** – Styling
- **TypeScript** – Type safety
- **Biome** – Linting and formatting

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Scripts

| Command     | Description            |
| ----------- | ---------------------- |
| `npm run dev`    | Start development server |
| `npm run build`  | Build for production     |
| `npm run start`  | Start production server  |
| `npm run lint`   | Run Biome linter         |
| `npm run format` | Format code with Biome   |

## Project Structure

```
src/
├── app/           # Next.js App Router pages and layouts
│   ├── blog/      # Blog posts (MDX)
│   └── page.mdx   # Home page
├── component/     # Reusable React components
├── constants/     # App constants
└── utils/         # Utility functions
```

## Adding Blog Posts

Add new `.mdx` files under `src/app/blog/`. Each folder represents a post route (e.g. `blog/my-post/page.mdx` → `/blog/my-post`).
