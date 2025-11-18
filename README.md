# Story Editor & Previewer

A powerful visual editor for creating and previewing rich stories with various content blocks, supporting real-time editing, dynamic previews, and flexible embedding via a dedicated embedded framework.

## Overview

Story Editor & Previewer is a React-based application that allows users to create multimedia stories by combining different content blocks (titles, paragraphs, images, videos, etc.). It features a split-screen editing interface and a dedicated embedded framework to seamlessly integrate created stories into external websites, apps, or platforms.

## Key Features

* **Rich Content Blocks**: Support for titles (H1-H6), paragraphs, images, videos, GIFs, audio, scroll animations, and image mosaics, with extensive styling options.
* **Intuitive Editing**: Real-time preview, block reordering, deletion, and background customization.
* **Export & Embedding**:

  * Export story data as JSON.
  * **Embedded Framework**: A lightweight, standalone renderer to embed stories into external systems via components or iframes, with cross-origin communication support.

## Embedded Framework (Core Feature)

The embedded framework is a self-contained module designed to render stories in external environments (websites, apps, or third-party platforms) while maintaining interactivity and style consistency.

### Core Capabilities

* **Independent Rendering**: Renders stories without relying on the full editor, ensuring minimal bundle size.
* **Dynamic Data Integration**: Accepts story data via `localStorage`, direct props, or cross-window messages (for iframes).
* **Responsive Design**: Adapts to parent container sizes, supporting mobile and desktop layouts.
* **Cross-Origin Communication**: Enables parent pages to send updates (e.g., new story data) to the embedded story via `window.postMessage`.
* **Style Isolation**: Uses scoped CSS to prevent conflicts with the parent page’s styles.

### How to Use the Embedded Framework

The framework supports two embedding modes: **Component Embedding** (for React projects) and **Iframe Embedding** (for non-React/ cross-platform use).

#### 1. Component Embedding (React Projects)

```jsx
import EmbedApp from './path-to/EmbedApp';

function MyPage() {
  const storyData = {
    id: "story-123",
    blocks: [/* story blocks from editor export */]
  };

  return (
    <div className="story-container">
      <EmbedApp storyData={storyData} />
    </div>
  );
}
```

* **Props**:

  * `storyData`: (Optional) Initial story data (JSON object from editor export).
  * `storageKey`: (Optional) Key for `localStorage` to load story data (e.g., `story-123`).

#### 2. Iframe Embedding (Cross-Platform)

```html
<iframe 
  id="story-iframe"
  src="/path-to/embed.html" 
  width="100%" 
  height="600px"
  frameBorder="0"
></iframe>

<script>
  const iframe = document.getElementById('story-iframe');
  iframe.onload = () => {
    iframe.contentWindow.postMessage(
      {
        type: 'LOAD_STORY',
        data: { /* story data from editor export */ }
      },
      '*' // Restrict to specific origin in production
    );
  };
</script>
```

* `embed.html` is a lightweight entry point located in the `embed/` directory.
* **Communication**: Use `window.postMessage` to:

  * Load new story data: `{ type: 'LOAD_STORY', data: {...} }`
  * Receive events from the embedded story (e.g., scroll progress)

## Technologies Used

* **Core Framework**: React 18
* **Embedded Framework**: React (with tree-shaking for minimal size)
* **Routing**: React Router
* **Animations**: Framer Motion
* **Scroll Detection**: React Intersection Observer
* **Styling**: CSS Modules + Tailwind CSS (scoped for embedding)
* **Build Tool**: Vite (with separate builds for editor and embedded framework)

## Prerequisites

* Node.js (v14+), npm/yarn

## Installation & Setup

```bash
git clone <repo-url>
cd story-editor
npm install
npm run dev
```

* Editor: `http://localhost:5173`
* Embedded preview: `http://localhost:5173/embed`


### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

* Outputs: `dist/` (editor) and `dist/embed/` (embedded framework)

## License

[Add license information here]
