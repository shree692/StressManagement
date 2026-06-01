# MindEase Deployment Guide

Complete guide for deploying the MindEase application to production.

## Pre-Deployment Checklist

- [ ] All pages tested locally (`npm run dev`)
- [ ] Build succeeds (`npm run build`)
- [ ] No console errors
- [ ] Environment variables configured
- [ ] API endpoints tested
- [ ] Images optimized
- [ ] Mobile responsive verified
- [ ] Accessibility check passed
- [ ] Security headers configured

## 1. Netlify Deployment

### Option A: Connect Git Repository

1. **Sign up/Login to Netlify**
   - Visit https://netlify.com
   - Connect your GitHub account

2. **Create New Site**
   - Click "New site from Git"
   - Select your repository
   - Netlify auto-detects Vite

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 20

4. **Set Environment Variables**
   - Go to Site Settings → Build & Deploy → Environment
   - Add: `REACT_APP_API_URL=https://your-api.com/api`

5. **Deploy**
   - Push to main branch
   - Netlify auto-deploys

### Option B: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

## 2. Vercel Deployment

### Option A: Git Integration

1. **Sign up/Login to Vercel**
   - Visit https://vercel.com
   - Import your Git repository

2. **Configure Project**
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`

3. **Set Environment Variables**
   - REACT_APP_API_URL=https://your-api.com/api

4. **Deploy**
   - Click Deploy
   - Automatic deployments on push

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

## 3. Custom Server Deployment (VPS/Dedicated)

### Using Nginx

```bash
# Build the app
npm run build

# Copy dist folder to server
scp -r dist/ user@your-server:/var/www/mindease/

# Configure Nginx
sudo nano /etc/nginx/sites-available/mindease
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    root /var/www/mindease/dist;
    index index.html index.htm;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/mindease /etc/nginx/sites-enabled/

# Test config
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### Using Apache

```apache
<VirtualHost *:80>
    ServerName your-domain.com
    ServerAlias www.your-domain.com
    DocumentRoot /var/www/mindease/dist

    <Directory /var/www/mindease/dist>
        Options -MultiViews
        RewriteEngine On
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteRule ^ index.html [QSA,L]
    </Directory>

    # Enable GZIP
    <IfModule mod_deflate.c>
        AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
    </IfModule>
</VirtualHost>
```

## 4. SSL Certificate (HTTPS)

### Using Let's Encrypt

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d your-domain.com -d www.your-domain.com

# Auto-renewal
sudo certbot renew --dry-run
```

### Netlify/Vercel
- Automatically provisions SSL certificates
- HTTPS enabled by default

## 5. Backend API Deployment

### Option A: Heroku

```bash
# Create Heroku app
heroku create mindease-api

# Configure environment
heroku config:set MONGODB_URI=your-mongodb-uri

# Deploy
git push heroku main
```

### Option B: Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway up
```

### Option C: DigitalOcean App Platform

1. Connect your GitHub repository
2. Select Node.js as runtime
3. Set environment variables
4. Deploy

### Option D: AWS (EC2 + RDS)

```bash
# SSH into instance
ssh -i key.pem ec2-user@your-instance

# Install Node
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20

# Clone and deploy
git clone your-repo
cd your-repo/server
npm install
npm start
```

Use PM2 for process management:
```bash
npm install -g pm2
pm2 start index.js
pm2 startup
pm2 save
```

## 6. Database Setup

### MongoDB Atlas

1. Create free cluster at https://mongodb.com/cloud/atlas
2. Get connection string
3. Set `MONGODB_URI` environment variable

### PostgreSQL on DigitalOcean

```bash
# Create managed database
doctl databases create mindease-db --region nyc3

# Get connection details
doctl databases connection mindease-db
```

## 7. Environment Variables

**Frontend (.env)**
```
REACT_APP_API_URL=https://api.your-domain.com
REACT_APP_ANALYTICS_ID=your-analytics-id
```

**Backend (.env)**
```
PORT=3000
MONGODB_URI=your-mongodb-uri
JWT_SECRET=your-secret-key
EMAIL_USER=your-email
EMAIL_PASS=your-app-password
```

## 8. Performance Optimization

### Image Optimization
- Use responsive images with `srcset`
- Compress images before deployment
- Use modern formats (WebP)

### Caching Strategy
- Set cache headers via Netlify/Vercel
- Use service workers for offline support
- Enable browser caching

### Code Splitting
- Already implemented in Vite
- Monitor bundle size: `npm run build -- --report`

## 9. Monitoring & Analytics

### Error Tracking
- Add Sentry integration for error monitoring
- Set up CloudFlare for DDoS protection

### Analytics
```javascript
// Add to src/main.jsx
if (process.env.REACT_APP_ANALYTICS_ID) {
  // Initialize your analytics
}
```

### Logs
- Netlify: Logs tab in dashboard
- Vercel: Analytics & Logs in project settings
- Custom server: Use PM2 logs or systemd journal

## 10. Post-Deployment

- [ ] Test all pages work
- [ ] Verify API connections
- [ ] Check mobile responsiveness
- [ ] Test form submissions
- [ ] Monitor error logs
- [ ] Check performance metrics
- [ ] Set up uptime monitoring
- [ ] Enable auto-backups

## Useful Commands

```bash
# Build for production
npm run build

# Analyze bundle
npm run build -- --report

# Preview build locally
npm run preview

# Check for security vulnerabilities
npm audit

# Update dependencies
npm update
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### API Connection Issues
- Verify `REACT_APP_API_URL` is set
- Check CORS headers on backend
- Test API endpoint directly

### 404 on Refresh
- Ensure SPA rewrites are configured
- Netlify uses `netlify.toml` (auto-handled)
- Vercel uses `vercel.json` (auto-handled)

### Performance Issues
- Check bundle size: `npm run build -- --report`
- Enable Gzip compression
- Use CDN for images
- Optimize database queries

## Support

- Netlify Docs: https://docs.netlify.com
- Vercel Docs: https://vercel.com/docs
- React: https://react.dev
- Vite: https://vitejs.dev
