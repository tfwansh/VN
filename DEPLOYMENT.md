# VayuNetra Deployment Guide

This guide covers various deployment options for VayuNetra, from development to production environments.

## 📋 Prerequisites

- Node.js 18 or higher
- PostgreSQL database (optional - app includes in-memory storage)
- Environment variables configured

## 🚀 Replit Deployment (Recommended)

### Step 1: Fork or Import
1. Fork this Repl or import the repository to Replit
2. Replit will automatically detect the Node.js project

### Step 2: Environment Setup
1. In your Repl, go to the "Secrets" tab (lock icon)
2. Add any required environment variables:
   ```
   DATABASE_URL=your_postgresql_url (optional)
   NODE_ENV=production
   ```

### Step 3: Run the Application
1. Click the "Run" button or use the command:
   ```bash
   npm run dev
   ```
2. The app will be available at your Repl URL

### Step 4: Deploy with Replit Deployments
1. Click the "Deploy" button in your Repl
2. Choose "Replit Deployments"
3. Configure your deployment settings:
   - **Name**: vayunetra-app
   - **Build Command**: `npm run build`
   - **Run Command**: `npm start` 
4. Click "Deploy"
5. Your app will be live at `https://your-deployment-name.replit.app`

### Benefits of Replit Deployment
- Zero-config deployment
- Automatic HTTPS
- Custom domain support
- Built-in monitoring
- Easy rollbacks

## 🐳 Docker Deployment

### Local Docker
```bash
# Build and run with Docker
docker build -t vayunetra .
docker run -p 5000:5000 vayunetra
```

### Docker Compose (with PostgreSQL)
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## ☁️ Cloud Platform Deployments

### Vercel
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - **Framework Preset**: Other
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
3. Add environment variables in Vercel dashboard
4. Deploy automatically on git push

### Railway
1. Connect repository to Railway
2. Add environment variables:
   ```
   DATABASE_URL=postgresql://...
   PORT=5000
   NODE_ENV=production
   ```
3. Railway auto-detects Node.js and deploys

### Heroku
```bash
# Create app
heroku create vayunetra-app

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

### DigitalOcean App Platform
1. Create new app from GitHub repository
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Run Command**: `npm start`
3. Add environment variables
4. Deploy with automatic builds on push

## 🗄️ Database Setup

### Using Neon Database (Recommended)
1. Create account at [neon.tech](https://neon.tech)
2. Create new database project
3. Copy connection string
4. Add to environment variables:
   ```
   DATABASE_URL=postgresql://username:password@ep-xxxxx.us-east-1.aws.neon.tech/vayunetra?sslmode=require
   ```

### Local PostgreSQL
```bash
# Install PostgreSQL
# Create database
createdb vayunetra

# Set environment variable
export DATABASE_URL=postgresql://localhost:5432/vayunetra
```

### Database Migration
```bash
# Push schema to database
npm run db:push

# Generate database client
npm run db:generate
```

## 🔧 Production Configuration

### Environment Variables
Create production environment variables:

```bash
# Required
NODE_ENV=production
PORT=5000

# Optional
DATABASE_URL=postgresql://your-db-url
ALLOWED_ORIGINS=https://yourdomain.com
```

### Security Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS for your domain
- [ ] Use HTTPS in production
- [ ] Set secure database passwords
- [ ] Configure rate limiting
- [ ] Enable request logging
- [ ] Set up monitoring

### Performance Optimization
- [ ] Enable gzip compression
- [ ] Configure CDN for static assets
- [ ] Set up database connection pooling
- [ ] Enable caching headers
- [ ] Monitor memory usage

## 📊 Monitoring and Logging

### Health Check Endpoint
The app includes a health check at `/health`:
```bash
curl https://your-app.com/health
```

### Logging
- Server logs are written to console
- Configure log aggregation service (e.g., LogRocket, Sentry)
- Monitor API response times and error rates

### Monitoring Tools
- **Replit**: Built-in monitoring dashboard
- **Vercel**: Analytics and monitoring
- **Railway**: Resource usage metrics
- **Custom**: Set up Prometheus + Grafana

## 🔄 CI/CD Pipeline

### GitHub Actions (Example)
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm test
      - name: Deploy to Replit
        # Add deployment steps
```

## 🚨 Troubleshooting

### Common Issues

**App not starting**
- Check Node.js version (18+ required)
- Verify all dependencies installed: `npm install`
- Check environment variables are set

**Database connection errors**
- Verify DATABASE_URL format
- Check database server is running
- Ensure database exists and is accessible

**Build failures**
- Clear node_modules: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run type-check`
- Verify all required files exist

**Port binding issues**
- Use environment PORT variable
- Default port is 5000
- Check for port conflicts

### Getting Help
1. Check application logs
2. Verify environment variables
3. Test database connectivity
4. Review security settings
5. Check platform-specific documentation

## 🔄 Updates and Maintenance

### Updating the Application
```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Run database migrations
npm run db:push

# Rebuild and restart
npm run build
npm start
```

### Backup Strategy
- Regular database backups
- Environment variable backups
- Code repository backups
- Document configuration changes

---

For platform-specific issues, refer to the respective documentation:
- [Replit Docs](https://docs.replit.com)
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Heroku Docs](https://devcenter.heroku.com)