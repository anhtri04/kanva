# Kanva - AWS Diagram Tool

An Electron-based AWS architecture diagram tool with Terraform generation capabilities.

## Project Structure

```
kanva/
├── src/
│   ├── main/              # Electron main process (Node.js)
│   │   ├── main.ts        # Entry point
│   │   └── preload.ts     # Preload script for secure IPC
│   ├── renderer/          # React frontend
│   │   ├── index.html     # HTML template
│   │   ├── index.tsx      # React entry
│   │   ├── App.tsx        # Main app component
│   │   └── electron.d.ts  # TypeScript declarations
│   └── shared/            # Shared types
│       └── types.ts       # Common interfaces
├── assets/                # Static assets
│   └── icons/            # AWS service icons
├── dist/                  # Build output (generated)
├── package.json
├── tsconfig.json          # TypeScript config for renderer
├── tsconfig.main.json     # TypeScript config for main
└── vite.config.ts         # Vite configuration
```

## Tech Stack

- **Electron**: Desktop app framework
- **React**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server

## Scripts

- `npm run dev` - Start Vite dev server for frontend development
- `npm run build` - Build both main and renderer for production
- `npm start` - Build and run Electron app
- `npm run build:main` - Build main process only
- `npm run build:renderer` - Build renderer process only

## Next Steps

1. Create AWS services library (icons + metadata)
2. Build drag-and-drop canvas component
3. Implement diagram serialization
4. Add Terraform generation in main process
5. Add import/export functionality

## Development

### Running in Development

```bash
# Terminal 1: Start Vite dev server
npm run dev

# Terminal 2: Build and run Electron (after dev server is ready)
npm run build:main
npm run electron
```

### Architecture

- **Main Process**: Handles file system operations, Terraform generation, and IPC
- **Renderer Process**: React app with canvas for diagram drawing
- **IPC**: Secure communication via contextBridge and ipcRenderer

## License

MIT
