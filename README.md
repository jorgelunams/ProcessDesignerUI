# Process Designer UI

A React-based user interface for designing and managing processes.

## Getting Started

### Installation

```bash
npm install
```

### Running the Application

```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## Project Structure

```
ProcessDesignerUI/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── LeftPanel.js
│   │   ├── LeftPanel.css
│   │   ├── MainContent.js
│   │   └── MainContent.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## Features

- **Left Panel Menu**: Navigation menu with "Design Process" as the first option
- **Responsive Layout**: Flexible design that adapts to different screen sizes
- **Extensible**: Easy to add more menu items in the future

## Adding More Menu Items

To add more menu items, edit the `menuItems` array in `src/components/LeftPanel.js`:

```javascript
const menuItems = [
  { id: 'design-process', label: 'Design Process', icon: '📋' },
  { id: 'new-item', label: 'New Item', icon: '🆕' }
  // Add more items here
];
```
