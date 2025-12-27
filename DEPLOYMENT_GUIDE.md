# Hostinger Deployment Guide - Next.js Application

This guide provides step-by-step instructions to deploy your Next.js "Coming Soon" application on Hostinger.

## Prerequisites

- Hostinger account with **Node.js hosting plan** (VPS or Business/Cloud hosting)
- Git installed on your local machine
- SSH access to your Hostinger server
- Domain name configured (optional but recommended)

---

## Step 1: Prepare Your Application Locally

### 1.1 Verify Everything Works Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000` to ensure everything works correctly.

### 1.2 Build the Application

```bash
# Create production build
npm run build
```

Ensure the build completes without errors.

---

## Step 2: Set Up Hostinger Hosting

### 2.1 Choose the Right Hosting Plan

- **VPS Hosting** (Recommended): Full control, Node.js support
- **Cloud Hosting**: Node.js support with easier management
- **Business Hosting**: Some plans support Node.js

### 2.2 Access Your Hostinger Panel

1. Log in to your Hostinger account
2. Go to your hosting dashboard
3. Navigate to **Advanced** → **SSH Access**
4. Enable SSH access and note your credentials

---

## Step 3: Connect to Your Server via SSH

### 3.1 Get SSH Credentials

From Hostinger panel:
- **SSH Host**: your-server-ip or ssh.hostinger.com
- **SSH Port**: Usually 22 or 65002
- **Username**: Provided in SSH access section
- **Password**: Your Hostinger account password

### 3.2 Connect via SSH

**Windows (using PowerShell or CMD):**
```bash
ssh username@your-server-ip -p port
```

**Mac/Linux:**
```bash
ssh username@your-server-ip -p port
```

Enter your password when prompted.

---

## Step 4: Install Node.js and PM2 on Server

### 4.1 Check Node.js Version

```bash
node --version
npm --version
```

If Node.js is not installed or version is below 18:

```bash
# Install Node Version Manager (NVM)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Reload shell
source ~/.bashrc

# Install Node.js 18
nvm install 18
nvm use 18
nvm alias default 18
```

### 4.2 Install PM2 (Process Manager)

```bash
npm install -g pm2
```

---

## Step 5: Upload Your Application to Server

### Option A: Using Git (Recommended)

#### 5.1 Create Git Repository (if not already)

On your local machine:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial deployment"
```

#### 5.2 Push to GitHub/GitLab

```bash
# Create a repository on GitHub/GitLab first
# Then push your code
git remote add origin https://github.com/yourusername/coming-soon.git
git branch -M main
git push -u origin main
```

#### 5.3 Clone on Server

On Hostinger server:

```bash
# Navigate to your web directory
cd ~/htdocs  # or ~/public_html

# Clone your repository
git clone https://github.com/yourusername/coming-soon.git

# Navigate to project
cd coming-soon
```

### Option B: Using FTP/SFTP

1. Use FileZilla or WinSCP
2. Connect using your Hostinger FTP credentials
3. Upload all project files to `~/htdocs/coming-soon`

---

## Step 6: Install Dependencies and Build

On the server:

```bash
# Navigate to project directory
cd ~/htdocs/coming-soon

# Install dependencies
npm install

# Build the application
npm run build
```

---

## Step 7: Start the Application with PM2

### 7.1 Start with PM2

```bash
# Start the application using PM2
pm2 start ecosystem.config.js

# Or start directly
pm2 start npm --name "coming-soon" -- start
```

### 7.2 Verify It's Running

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs coming-soon

# Check if application is responding
curl http://localhost:3000
```

### 7.3 Configure PM2 to Start on Reboot

```bash
# Generate startup script
pm2 startup

# Save current process list
pm2 save
```

---

## Step 8: Configure Domain and Web Server

### 8.1 Using Hostinger's Built-in Web Server

If Hostinger provides a control panel for Node.js apps:

1. Go to Hostinger panel
2. Navigate to **Node.js Applications**
3. Add new application:
   - **Application Root**: `/htdocs/coming-soon`
   - **Application URL**: your-domain.com
   - **Application Startup File**: `server.js` or leave default
   - **Port**: 3000

### 8.2 Using Reverse Proxy (Nginx/Apache)

#### For Nginx:

Create a new configuration file (Hostinger may have this in panel):

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Restart Nginx:
```bash
sudo systemctl restart nginx
```

#### For Apache:

Enable required modules:
```bash
sudo a2enmod proxy
sudo a2enmod proxy_http
sudo systemctl restart apache2
```

Add to your virtual host configuration:
```apache
<VirtualHost *:80>
    ServerName your-domain.com

    ProxyPreserveHost On
    ProxyPass / http://localhost:3000/
    ProxyPassReverse / http://localhost:3000/
</VirtualHost>
```

---

## Step 9: Set Up SSL Certificate (HTTPS)

### 9.1 Using Hostinger Panel

1. Go to Hostinger panel
2. Navigate to **SSL**
3. Install free Let's Encrypt SSL certificate
4. Wait for activation (usually 5-15 minutes)

### 9.2 Using Certbot (Command Line)

```bash
# Install certbot
sudo apt-get update
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Auto-renewal (certbot sets this up automatically)
sudo certbot renew --dry-run
```

---

## Step 10: Configure Environment Variables (if needed)

If your app uses environment variables:

```bash
# Create .env.production file
nano .env.production
```

Add your variables:
```env
NODE_ENV=production
PORT=3000
# Add other variables as needed
```

Restart the application:
```bash
pm2 restart coming-soon
```

---

## Step 11: Testing Your Deployment

### 11.1 Test Application

Visit your domain: `https://your-domain.com`

### 11.2 Check Application Health

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs coming-soon --lines 50

# Monitor resources
pm2 monit
```

---

## Useful PM2 Commands

```bash
# View all running processes
pm2 list

# Restart application
pm2 restart coming-soon

# Stop application
pm2 stop coming-soon

# Delete from PM2
pm2 delete coming-soon

# View logs
pm2 logs coming-soon

# Clear logs
pm2 flush

# Monitor resources
pm2 monit

# Restart on file changes (development)
pm2 restart coming-soon --watch
```

---

## Updating Your Application

When you make changes:

```bash
# On your local machine, commit and push
git add .
git commit -m "Update description"
git push origin main

# On server, pull changes
cd ~/htdocs/coming-soon
git pull origin main

# Install any new dependencies
npm install

# Rebuild
npm run build

# Restart with PM2
pm2 restart coming-soon
```

---

## Troubleshooting

### Application Not Starting

```bash
# Check logs
pm2 logs coming-soon

# Check if port is already in use
lsof -i :3000

# Kill process on port 3000 if needed
kill -9 $(lsof -t -i:3000)
```

### Out of Memory

```bash
# Increase PM2 memory limit
pm2 delete coming-soon
pm2 start ecosystem.config.js
```

The `ecosystem.config.js` already has `max_memory_restart: '1G'` configured.

### Domain Not Resolving

1. Check DNS settings in Hostinger panel
2. Verify domain is pointing to correct IP
3. DNS changes can take 24-48 hours to propagate

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or change port in package.json and ecosystem.config.js
```

---

## Quick Reference - Hostinger Specific

### Hostinger File Paths

- **Web root**: `~/htdocs` or `~/public_html`
- **Logs**: Check Hostinger panel or `/var/log/`
- **Node.js apps**: Accessible via Hostinger panel (if available)

### Hostinger Support

- **Documentation**: https://support.hostinger.com
- **Live Chat**: Available in Hostinger panel
- **Node.js Guide**: Search "Node.js" in Hostinger support

---

## Security Checklist

- ✅ SSL certificate installed (HTTPS)
- ✅ Firewall configured (if VPS)
- ✅ SSH key authentication enabled (recommended)
- ✅ Regular backups configured
- ✅ Dependencies updated (`npm audit fix`)
- ✅ Environment variables secured
- ✅ `.env` files not committed to Git

---

## Performance Optimization

1. **Enable caching** in Next.js config
2. **Use CDN** for static assets (Cloudflare)
3. **Compress responses** (already configured in next.config.js)
4. **Monitor performance** with PM2 monit
5. **Set up logging** for production errors

---

## Backup Strategy

### Automated Backups (Recommended)

```bash
# Create backup script
nano ~/backup.sh
```

Add:
```bash
#!/bin/bash
cd ~/htdocs
tar -czf ~/backups/coming-soon-$(date +%Y%m%d).tar.gz coming-soon
# Keep only last 7 days
find ~/backups -name "coming-soon-*.tar.gz" -mtime +7 -delete
```

Make executable and schedule:
```bash
chmod +x ~/backup.sh
crontab -e
# Add: 0 2 * * * ~/backup.sh
```

---

## Summary

Your Next.js application is now deployed on Hostinger!

**Access your site**: https://your-domain.com

**Manage application**: `pm2 status`, `pm2 logs`, `pm2 restart`

**Update process**: `git pull` → `npm install` → `npm run build` → `pm2 restart`

For additional help, contact Hostinger support or refer to Next.js deployment documentation.
