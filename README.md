# Story Editor & Previewer

A multimedia story editor and previewer application that allows creating stories with various content blocks (titles, paragraphs, images, videos, GIFs, and audio).

## Prerequisites

Before running this application, ensure you have the following installed:
- Node.js (v14 or later recommended)
- npm (usually comes with Node.js) or yarn

## Installation

1. Clone or download the repository to your local machine
2. Navigate to the project directory in your terminal:
   ```
   cd path/to/project
   ```
3. Install dependencies:
   ```
   npm install
   # or
   yarn install


   npm install react-icons 

   npm install -D tailwindcss postcss autoprefixer

   npx tailwindcss init -p
   ```

## Running the Application

To start the development server:

```
npm run dev
# or
yarn dev
```

This will launch the application in development mode. Open your browser and navigate to `http://localhost:5173` (or the port indicated in your terminal) to use the application.

## Features

- Create and edit stories with multiple content blocks
- Support for various media types (images, videos, GIFs, audio)
- Customize alignment for different content blocks
- Preview your story in a separate view
- Export your story as JSON
- Customize background color

## Usage

1. **Editor View**: 
   - Add new content blocks using the "Add Content Blocks" section
   - Edit block content using the form fields
   - Reorder blocks with the up/down arrows
   - Delete blocks with the trash icon
   - Change background color using the color picker

2. **Preview View**:
   - Click "Open Preview" to see how your story will look
   - Return to editor using the "← Back to Editor" button

3. **Export**:
   - Click "Export JSON" to download your story as a JSON file

## Technologies Used

- React
- React Router
- Framer Motion (for animations)
- React Intersection Observer (for scroll animations)
- CSS (with custom styling)