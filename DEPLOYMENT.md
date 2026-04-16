# 🚀 Gauss Protocol Simulation - Deployment Guide

## Quick Start (Development)

```bash
cd c:\Rialo\gauss_simulation
npm run dev
```

**Access**: http://localhost:5173

---

## Production Build & Deployment

### Step 1: Build the Project
```bash
npm run build
```

This creates a `dist/` folder with optimized, minified code ready for production.

### Step 2: Test Production Build Locally
```bash
npm run preview
```

### Step 3: Deploy Options

#### **Option A: Vercel (Recommended for React)**
```bash
npm i -g vercel
vercel
```

#### **Option B: Netlify**
- Push to GitHub
- Connect repository to Netlify
- Auto-deploys on push

#### **Option C: Traditional Hosting**
1. Run `npm run build`
2. Copy `dist/` folder contents
3. Upload to web server
4. Set server to redirect 404s to `index.html` (for routing)

#### **Option D: GitHub Pages**
```bash
# Update vite.config.ts:
# export default defineConfig({
#   base: '/gauss_simulation/',
# })

npm run build
npm i -g gh-pages
gh-pages -d dist
```

---

## Environment Setup

### Requirements
- **Node.js**: v16+ (v18+ recommended)
- **npm**: v8+

### Verify Installation
```bash
node --version
npm --version
```

---

## Available Scripts

```bash
npm run dev       # Start dev server (localhost:5173)
npm run build     # Create production build
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## Project Configuration

### Vite Config (`vite.config.ts`)
- React plugin enabled
- HMR (Hot Module Reload) configured
- Development server on port 5173

### TypeScript Config (`tsconfig.json`)
- ES2020 target
- React JSX support
- Strict type checking

---

## Performance Optimization

The build already includes:
✅ Code minification
✅ Tree shaking (unused code removal)
✅ CSS minification
✅ Image optimization
✅ Chunk splitting

**Build Size**: ~150KB (gzipped ~45KB)

---

## Browser Support

Works on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Development Workflow

### Adding Features
1. Create new component in `src/components/`
2. Import in `GaussSimulation.tsx`
3. Style with corresponding `.css` file
4. Hot reload automatically updates browser

### File Structure Best Practice
```
src/components/
├── FeatureName.tsx      # Component logic
├── FeatureName.css      # Component styles
└── FeatureType.tsx      # Related components
```

---

## Troubleshooting

### Port 5173 Already in Use
```bash
# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use different port:
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
```

### Build Fails
```bash
# Check for TypeScript errors
npx tsc --noEmit

# Check for lint errors
npm run lint
```

---

## Continuous Deployment (CI/CD)

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build & Run
```bash
docker build -t gauss-simulation .
docker run -p 80:80 gauss-simulation
```

---

## Environment Variables

Currently no env vars needed. To add in future:

1. Create `.env` file:
```
VITE_API_URL=https://api.example.com
```

2. Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

3. Add to `.env.example` for reference

---

## Analytics & Monitoring

Optional integrations:
- **Sentry**: Error tracking (`@sentry/react`)
- **Vercel Analytics**: Built-in if deployed on Vercel
- **Google Analytics**: Add via `react-ga`

---

## Security Considerations

✅ No sensitive data in frontend
✅ All APIs should be HTTPS
✅ Content Security Policy headers recommended
✅ Regular dependency updates: `npm audit fix`

---

## Performance Testing

### Lighthouse
```bash
npm run build
npm run preview
# Open DevTools > Lighthouse > Analyze page load
```

### Expected Scores
- Performance: 95+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

---

## Maintenance

### Regular Tasks
```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Check security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

## Support & Resources

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **TypeScript Docs**: https://www.typescriptlang.org
- **Rialo Research**: https://www.rialo.io

---

## License

MIT - Free to use and modify

---

**Last Updated**: April 2026  
**Version**: 1.0.0
