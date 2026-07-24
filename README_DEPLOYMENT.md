# 🚀 MediRun - Vercel Deployment Instructions

## ✅ What's Been Configured

Your MediRun app is now ready for Vercel deployment with Gemini AI chatbot! Here's what has been set up:

1. **Environment Variables**: `.env` file created with your Gemini API key
2. **Vercel Configuration**: `vercel.json` already configured for proper API routing
3. **Gemini Integration**: Server properly configured to use environment variables
4. **Security**: `.gitignore` ensures your API key won't be committed to Git

## 📋 Your Gemini API Key

```
AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw
```

## 🧪 Test Locally First (Recommended)

Before deploying to Vercel, test that Gemini is working locally:

```bash
# Navigate to your project directory
cd Medirun-demo1

# Install dependencies (if not already done)
npm install

# Test the Gemini API connection
npm run test:gemini

# If test passes, start the development server
npm run dev

# Open http://localhost:3000 and test the AI chatbot
```

## 🌐 Deploy to Vercel

### Option 1: Deploy via Vercel CLI (Fastest)

```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Navigate to your project
cd Medirun-demo1

# Deploy (follow the prompts)
vercel

# When prompted, set the environment variable:
# GEMINI_API_KEY = AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw
```

### Option 2: Deploy via Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Configure Gemini API for production"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your repository
   - Vercel will auto-detect settings

3. **Add Environment Variable** (CRITICAL STEP!)
   - In the "Configure Project" section, expand "Environment Variables"
   - Add:
     - **Name:** `GEMINI_API_KEY`
     - **Value:** `AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw`
     - **Environments:** Check all (Production, Preview, Development)
   - Click "Add"

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for the build
   - Your app will be live at `https://your-app-name.vercel.app`

## 🧪 Test Your Deployed Chatbot

Once deployed:

1. Open your Vercel URL (e.g., `https://medirun-demo1.vercel.app`)
2. Click the floating AI Health Concierge button (bottom right)
3. Try these test questions:
   - "What are the side effects of Amoxicillin?"
   - "How should I take Paracetamol?"
   - "What food should I avoid with Ciprofloxacin?"

### Expected Behavior
- The chatbot should respond within 2-3 seconds
- Responses should be in English or Nigerian Pidgin (based on language toggle)
- Messages should appear in the chat interface

## 🔧 Troubleshooting

### Problem: Chatbot not responding

**Check 1: Environment Variable**
```bash
# Via Vercel CLI
vercel env ls

# Expected output should show GEMINI_API_KEY
```

**Check 2: Function Logs**
- Go to Vercel Dashboard > Your Project > "Logs" tab
- Look for errors mentioning "GEMINI_API_KEY" or "GoogleGenAI"

**Check 3: Redeploy**
- Sometimes environment variables need a fresh deployment
- In Vercel Dashboard: Deployments > Latest > Three dots > "Redeploy"

### Problem: API endpoints returning 404

**Solution:**
- Verify `vercel.json` has the correct rewrites configuration
- The file should contain:
```json
{
  "version": 2,
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api"
    }
  ]
}
```

### Problem: Build fails on Vercel

**Check:**
1. Run `npm run lint` locally to check for TypeScript errors
2. Run `npm run build` locally to test the build process
3. Check Vercel build logs for specific error messages

## 🔐 Security Best Practices

✅ **Already Implemented:**
- API key is in `.env` (not committed to Git)
- `.gitignore` excludes all `.env*` files
- Environment variables are loaded securely on Vercel

⚠️ **Remember:**
- Never commit `.env` files to Git
- Never share your API key publicly
- Rotate your API key if accidentally exposed

## 📊 Monitoring Your Deployment

After deployment, monitor:

1. **Function Logs**: Vercel Dashboard > Logs
2. **Usage**: Check Gemini API console for usage stats
3. **Performance**: Vercel Analytics (if enabled)

## 🎉 Success Checklist

- [ ] Local test passed (`npm run test:gemini`)
- [ ] Environment variable added to Vercel
- [ ] Deployment successful
- [ ] Chatbot responding correctly
- [ ] No errors in Vercel function logs

## 🆘 Need Help?

If you're still having issues:

1. Check the browser console (F12) for frontend errors
2. Check Vercel function logs for backend errors
3. Verify the API key hasn't expired or been revoked
4. Ensure you're using the correct Gemini API endpoint

## 📝 Additional Configuration

### Custom Domain
- Go to Vercel Dashboard > Your Project > Settings > Domains
- Add your custom domain and follow DNS instructions

### Environment Variables for Different Environments
- You can set different API keys for Production/Preview/Development
- Go to Settings > Environment Variables
- Edit or add new variables for specific environments

---

**Your app is ready to go live! 🚀**

For detailed step-by-step guidance, see `VERCEL_DEPLOYMENT_GUIDE.md`
