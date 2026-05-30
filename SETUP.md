# Installation & Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Setup Steps

### Step 1: Node.js Installation
Make sure you have Node.js (v14+) installed:
```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

### Step 2: Install Project Dependencies
```bash
cd frontend
npm install
```

This will install all required packages including:
- React & React DOM
- Tailwind CSS
- Shadcn UI components
- Lucide React icons
- React Router
- And more...

### Step 3: Environment Setup (Optional)
If you want to connect to a backend API, create a `.env` file:
```bash
REACT_APP_BACKEND_URL=http://localhost:8001
```

### Step 4: Run the Application
```bash
npm start
```

Your portfolio will be available at `http://localhost:3000`

## Available Scripts

### `npm start`
Runs the app in development mode with hot reload.

### `npm run build`
Creates an optimized production build in the `build/` folder.

### `npm test`
Launches the test runner (if tests are configured).

## Troubleshooting

### Issue: Dependencies not installing
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use
**Solution**: 
```bash
# On macOS/Linux
PORT=3001 npm start

# On Windows
set PORT=3001 && npm start
```

### Issue: Tailwind styles not working
**Solution**: Make sure `tailwind.config.js` and `craco.config.js` are in the root of frontend directory.

## Customization Tips

### Change Colors
Edit `tailwind.config.js` to modify the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      // Add your custom colors here
    }
  }
}
```

### Update Content
All content is in the component files under `src/components/`:
- `Hero.jsx` - Main landing text
- `About.jsx` - About section
- `Skills.jsx` - Skills list
- `Projects.jsx` - Projects showcase
- etc.

### Add New Sections
1. Create a new component in `src/components/`
2. Import it in `App.js`
3. Add it to the render order

## Deployment

### Netlify (Recommended)
1. Create account at netlify.com
2. Drag and drop the `build/` folder
3. Done! Your site is live

### Vercel
1. Create account at vercel.com
2. Import from GitHub or upload project
3. Vercel auto-detects React and deploys

### GitHub Pages
```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

Deploy:
```bash
npm run deploy
```

## Need Help?

Contact: Omkalyankar2006@gmail.com

---

Happy Coding! 🚀
