# Vercel Deployment Guide

## 🚀 Deploy MGNREGA Bihar Dashboard to Vercel

### Prerequisites
- GitHub repository with your code
- Vercel account (free at vercel.com)

### Step 1: Prepare Your GitHub Repository
1. Make sure all changes are committed and pushed to GitHub
2. Your repository should include the `vercel.json` configuration file

### Step 2: Deploy to Vercel

#### Option A: Deploy via Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "New Project"
3. Import your `mgnrega-bihar-dashboard` repository
4. Configure the project:
   - **Framework Preset**: Other
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run vercel-build`
   - **Output Directory**: `client/build`
   - **Install Command**: `npm install`

#### Option B: Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from your project directory
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (select your account)
# - Link to existing project? N
# - Project name: mgnrega-bihar-dashboard
# - Directory: ./
```

### Step 3: Configure Environment Variables
In your Vercel dashboard:
1. Go to your project → Settings → Environment Variables
2. Add these variables:
   - `NODE_ENV`: `production`
   - `API_KEY`: `579b464db66ec23bdd0000010cc1581e2f6b4f014c05f3dbc3afd428`
   - `PORT`: `5000`

### Step 4: Custom Domain (Optional)
1. In Vercel dashboard → Domains
2. Add your custom domain
3. Configure DNS settings as shown

### 🎉 Your Dashboard Will Be Live!
- **Vercel URL**: `https://your-project-name.vercel.app`
- **Custom Domain**: `https://your-domain.com` (if configured)

### Features Available on Vercel:
✅ **Automatic Deployments** - Updates on every GitHub push
✅ **Global CDN** - Fast loading worldwide
✅ **HTTPS** - Automatic SSL certificates
✅ **Serverless Functions** - API endpoints work seamlessly
✅ **Analytics** - Built-in performance monitoring

### Troubleshooting:
- **Build Errors**: Check the build logs in Vercel dashboard
- **API Issues**: Verify environment variables are set correctly
- **404 Errors**: Ensure `vercel.json` routing is configured properly

### Performance Tips:
- Vercel automatically optimizes your React build
- API responses are cached globally
- Images and assets are served via CDN
- Serverless functions scale automatically

Your MGNREGA Bihar Dashboard will be production-ready and accessible to millions of users across India! 🇮🇳