# 🚀 Vue 3 Admin Panel - Deployment Guide

## 📋 **Pre-Deployment Checklist**

### Code Quality
- ✅ **No Linting Errors**: `npm run lint` passes
- ✅ **TypeScript**: No type errors
- ✅ **Dependencies**: All packages up to date
- ✅ **Environment**: Production variables set

### Testing
- ✅ **Functionality**: All features tested
- ✅ **Responsive**: Mobile/tablet/desktop
- ✅ **Browser**: Cross-browser compatibility
- ✅ **Performance**: Fast loading times

## 🔧 **Production Configuration**

### 1. Environment Variables

Create `.env.production`:
```env
VITE_API_URL=https://your-api-domain.com/api
VITE_APP_NAME=PoligonAdmin
VITE_APP_VERSION=1.0.0
```

### 2. Disable Demo Mode

Update `src/services/authService.js`:
```javascript
// Change this line:
const DEMO_MODE = true

// To:
const DEMO_MODE = false
```

### 3. Build Configuration

Update `vite.config.js` for production:
```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          ui: ['flowbite', 'preline']
        }
      }
    }
  },
  server: {
    port: 5173,
    host: true
  }
})
```

## 🏗️ **Build Process**

### 1. Install Dependencies
```bash
npm ci --production
```

### 2. Build for Production
```bash
npm run build
```

### 3. Preview Build
```bash
npm run preview
```

### 4. Test Production Build
- Open http://localhost:4173/
- Test all functionality
- Verify performance

## 🌐 **Deployment Options**

### Option 1: Static Hosting (Recommended)

#### Vercel
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Add environment variables
5. Deploy automatically

#### Netlify
1. Connect repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables
5. Deploy

#### GitHub Pages
1. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```
2. Run: `npm run deploy`

### Option 2: Docker Deployment

#### Dockerfile
```dockerfile
# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf
```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### Build and Run
```bash
docker build -t vue-admin-panel .
docker run -p 80:80 vue-admin-panel
```

### Option 3: Traditional Server

#### Apache (.htaccess)
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

#### Nginx
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/vue-admin-panel;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 🔒 **Security Configuration**

### 1. HTTPS Setup
- Use SSL certificates (Let's Encrypt)
- Force HTTPS redirects
- Set security headers

### 2. Environment Security
- Never commit `.env` files
- Use environment-specific configs
- Rotate API keys regularly

### 3. Content Security Policy
Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline';">
```

## 📊 **Performance Optimization**

### 1. Code Splitting
- Lazy load routes
- Split vendor chunks
- Optimize bundle size

### 2. Caching
- Set proper cache headers
- Use CDN for static assets
- Implement service worker

### 3. Monitoring
- Add error tracking (Sentry)
- Monitor performance (Web Vitals)
- Set up analytics

## 🔄 **CI/CD Pipeline**

### GitHub Actions
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - run: npm run deploy
```

## 🚨 **Post-Deployment**

### 1. Verification
- [ ] All pages load correctly
- [ ] Authentication works
- [ ] API calls succeed
- [ ] Mobile responsive
- [ ] Performance acceptable

### 2. Monitoring
- [ ] Error tracking active
- [ ] Analytics configured
- [ ] Uptime monitoring
- [ ] Performance metrics

### 3. Backup
- [ ] Code repository backed up
- [ ] Database backups scheduled
- [ ] Environment configs saved
- [ ] SSL certificates renewed

## 📞 **Support**

### Common Issues
1. **Build Fails**: Check Node.js version
2. **API Errors**: Verify environment variables
3. **Routing Issues**: Check server configuration
4. **Performance**: Optimize images and code

### Rollback Plan
1. Keep previous version ready
2. Database migration scripts
3. Environment variable backup
4. Quick deployment process

---

**🎯 Your Vue 3 Admin Panel is ready for production!**

