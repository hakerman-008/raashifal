# Deploying Rashifal Website to Vercel

This guide will help you deploy your Rashifal website to Vercel.

## Prerequisites

- A Vercel account (sign up at [vercel.com](https://vercel.com))
- Your code pushed to a GitHub repository

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel Dashboard**
   - Visit [vercel.com](https://vercel.com)
   - Click "Add New Project"

2. **Import Your Repository**
   - Select "Import Git Repository"
   - Choose your GitHub repository
   - Click "Import"

3. **Configure Your Project**
   - **Framework Preset**: Select "Vite" or "Other"
   - **Build Command**: `npm run build` (should be auto-detected)
   - **Output Directory**: `dist/public`
   - **Install Command**: `npm install`

4. **Deploy**
   - Click "Deploy"
   - Wait for the deployment to complete (usually 1-2 minutes)
   - Your website will be live at `your-project.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow the prompts**
   - Select your scope (personal account or team)
   - Confirm the project settings
   - Deploy!

## Important Files

The following files have been configured for Vercel deployment:

- **`vercel.json`**: Configuration for Vercel deployment
- **`api/rashifal.js`**: Serverless function for the API endpoint

## How It Works

- **Frontend**: Built as a static site using Vite
- **API**: Converted to Vercel serverless functions in the `/api` directory
- **Routing**: All routes go through the React app, except `/api/*` which goes to serverless functions

## Troubleshooting

### If you see source code instead of the website:

1. Make sure the build completed successfully
2. Check that `dist/public` contains your built files
3. Verify the `vercel.json` configuration is correct

### If the API doesn't work:

1. Check the Vercel function logs in the dashboard
2. Ensure `axios` is in your dependencies (it should be)
3. Verify the API endpoint is accessible at `your-domain.vercel.app/api/rashifal`

## Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Click on "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

## Environment Variables

This project doesn't require any environment variables for basic functionality. If you add features that need secrets, you can add them in:

Vercel Dashboard → Your Project → Settings → Environment Variables

---

**Developed with ✨ by Kshitiz**
