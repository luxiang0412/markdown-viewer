# MD2PDF

A Markdown editor with real-time preview and PDF export capabilities.

## Features

- Real-time Markdown preview with syntax highlighting
- Code block highlighting with Shiki
- Mermaid diagram support
- PDF export with customizable options
- Monaco Editor integration
- Dark/Light theme support

## Installation

```bash
# Install dependencies
pnpm install

# Build shared packages
pnpm build:packages

# Start development servers
pnpm dev
```

## Usage

### Development

```bash
# Start all services
pnpm dev

# Start only API server
pnpm dev:api

# Start only web frontend
pnpm dev:web

# Build for production
pnpm build
```

### Access

- Frontend: http://localhost:3000
- API: http://localhost:3001

## Project Structure

```
markdown-viewer/
├── apps/
│   ├── api/          # Fastify backend API
│   │   ├── src/
│   │   │   ├── routes/     # API routes
│   │   │   ├── services/   # Business logic
│   │   │   └── index.ts    # Entry point
│   │   └── package.json
│   └── web/          # React frontend
│       ├── src/
│       │   ├── components/ # React components
│       │   ├── hooks/      # Custom hooks
│       │   ├── store/      # Zustand store
│       │   └── main.tsx    # Entry point
│       └── package.json
├── packages/
│   ├── shared/       # Shared types and schemas
│   └── renderer/     # Markdown renderer
└── package.json      # Root package.json
```

## API Documentation

### Health Check

```http
GET /health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-02-02T00:00:00.000Z"
}
```

### Preview Markdown

```http
POST /api/preview
Content-Type: application/json

{
  "markdown": "# Hello World"
}
```

Response:
```json
{
  "success": true,
  "html": "<h1>Hello World</h1>",
  "frontmatter": {}
}
```

### Export PDF

```http
POST /api/export/pdf
Content-Type: application/json

{
  "markdown": "# Hello World",
  "filename": "output.pdf",
  "options": {
    "format": "A4",
    "margin": { "top": "20mm", "bottom": "20mm" }
  }
}
```

Response: PDF file binary

## Tech Stack

- **Frontend**: React 18, Vite, TypeScript, Zustand
- **Backend**: Fastify, Playwright
- **Rendering**: markdown-it, Shiki, Mermaid
- **Validation**: Zod

## Development Guide

### Adding New Features

1. Define types in `packages/shared`
2. Implement renderer logic in `packages/renderer`
3. Add API routes in `apps/api`
4. Build UI components in `apps/web`

### Building Packages

After modifying `packages/shared` or `packages/renderer`, rebuild them:

```bash
pnpm build:packages
```

### Testing

```bash
# Test API endpoints
curl http://localhost:3001/health

# Test preview
curl -X POST http://localhost:3001/api/preview \
  -H "Content-Type: application/json" \
  -d '{"markdown": "# Test"}'

# Test PDF export
curl -X POST http://localhost:3001/api/export/pdf \
  -H "Content-Type: application/json" \
  -d '{"markdown": "# Test", "filename": "test.pdf"}' \
  -o test.pdf
```

## License

MIT
