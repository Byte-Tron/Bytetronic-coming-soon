# Quick Deployment Checklist for Hostinger

## Pre-Deployment

- [ ] Verify application works locally: `npm run dev`
- [ ] Test production build: `npm run build`
- [ ] Commit all changes to Git
- [ ] Push to GitHub/GitLab repository

## On Hostinger Server

### 1. Initial Setup (One-time)
- [ ] SSH into Hostinger server
- [ ] Install Node.js 18+ using NVM
- [ ] Install PM2 globally: `npm install -g pm2`
- [ ] Navigate to web directory: `cd ~/htdocs`

### 2. Upload Application
- [ ] Clone repository: `git clone <your-repo-url>`
- [ ] Navigate to project: `cd coming-soon`
- [ ] Install dependencies: `npm install`
- [ ] Build application: `npm run build`

### 3. Start Application
- [ ] Start with PM2: `pm2 start ecosystem.config.js`
- [ ] Check status: `pm2 status`
- [ ] View logs: `pm2 logs coming-soon`
- [ ] Test locally: `curl http://localhost:3000`
- [ ] Save PM2 config: `pm2 save`
- [ ] Setup auto-start: `pm2 startup`

### 4. Configure Domain
- [ ] Set up reverse proxy (Nginx/Apache) or use Hostinger Node.js panel
- [ ] Point domain to application (port 3000)
- [ ] Verify site is accessible: `https://your-domain.com`

### 5. SSL Certificate
- [ ] Install SSL certificate via Hostinger panel
- [ ] Or use Certbot: `sudo certbot --nginx -d your-domain.com`
- [ ] Verify HTTPS works

## Post-Deployment

- [ ] Test all pages and functionality
- [ ] Check PM2 logs for errors
- [ ] Monitor resource usage: `pm2 monit`
- [ ] Set up automated backups

## Future Updates

```bash
# On server
cd ~/htdocs/coming-soon
git pull origin main
npm install
npm run build
pm2 restart coming-soon
```

---

**For detailed instructions, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**
