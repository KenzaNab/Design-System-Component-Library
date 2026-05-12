# @kenza/design-system

React component library with TypeScript. Button, Input, Badge, Modal, Table — all typed and documented.

> React 18 · TypeScript · Storybook

## Components
- **Button** — 4 variants, 3 sizes, loading state, icons
- **Input** — label, error, helper text, addons
- **Badge** — 5 variants (success, warning, danger, info, default)
- **Modal** — 3 sizes, click-outside to close
- **Table** — generic typed table, striped, row click handler

## Quick start
```bash
npm install && npm run storybook
```
Storybook at http://localhost:6006

## Usage
```tsx
import { Button, Badge, Modal, Input, Table } from '@kenza/design-system';

<Button variant="primary" size="md">Click me</Button>
<Badge variant="success">Active</Badge>
<Input label="Email" type="email" error="Invalid email" />
```

## License
MIT — Kenza Nabaghi
