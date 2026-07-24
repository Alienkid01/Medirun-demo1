# ✅ MediRun Vercel Deployment Checklist

## Pre-Deployment Checks

- [x] ✅ `.env` file created with Gemini API key
- [x] ✅ `.gitignore` configured to exclude `.env`
- [x] ✅ `vercel.json` configured for API routing
- [x] ✅ Server code updated to read from environment variables
- [x] ✅ Gemini client initialization configured correctly

## Your Configuration

**Gemini API Key:** `AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw`

**Model:** `gemini-3.6-flash`

**Endpoints Using Gemini:**
- `/api/ai-health-assistant` - Main chatbot endpoint
- `/api/check-interactions` - Drug interaction checker
- `/api/parse-prescription` - Prescription OCR parser

## Local Testing (Optional)

```bash
# 1. Test Gemini API connection
npm run test:gemini

# 2. Start development server
npm run dev

# 3. Test the chatbot
# - Open http://localhost:3000
# - Click AI Health Concierge button
# - Ask: "What are the side effects of Amoxicillin?"
```

## Vercel Deployment Steps

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Configure Gemini API for Vercel production"
git push origin main
```

### Step 2: Import to Vercel
1. Go to https://vercel.com/new
2. Select your GitHub repository
3. Vercel will auto-detect the configuration

### Step 3: Add Environment Variable ⚠️ CRITICAL
**In the "Configure Project" section:**

```
Environment Variable Name: GEMINI_API_KEY
Environment Variable Value: AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw
Environments: ✅ Production ✅ Preview ✅ Development
```

### Step 4: Deploy
Click "Deploy" and wait 2-3 minutes

## Post-Deployment Testing

### Test 1: Basic Health Query
```
Ask: "What are the side effects of Amoxicillin?"
Expected: Detailed response about Amoxicillin side effects
```

### Test 2: Nigerian Pidgin
```
1. Switch language to "Pidgin"
2. Ask: "Wetin be malaria?"
Expected: Response in Nigerian Pidgin
```

### Test 3: Drug Interaction Checker
```
Test from home page drug cards - should show interaction warnings
```

## Troubleshooting

### Issue: "GEMINI_API_KEY is not configured"
**Solution:**
1. Go to Vercel Dashboard > Your Project > Settings > Environment Variables
2. Verify `GEMINI_API_KEY` exists
3. If not, add it with value: `AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw`
4. Redeploy: Deployments > Latest > Three dots > Redeploy

### Issue: Chatbot responds but with generic fallback
**Solution:**
1. Check Vercel function logs for API errors
2. Verify the API key hasn't been revoked
3. Check Gemini API quotas/limits

### Issue: API endpoints return 404
**Solution:**
1. Verify `vercel.json` configuration
2. Check that API routes are under `/api/` prefix
3. Redeploy the project

## Success Criteria

✅ Deployment completes without errors
✅ App loads at Vercel URL
✅ AI chatbot button appears
✅ Chatbot responds to queries within 2-3 seconds
✅ No errors in browser console
✅ No errors in Vercel function logs

## Monitoring

### Vercel Dashboard
- **Logs:** Monitor function execution and errors
- **Analytics:** Track page views and performance
- **Usage:** Monitor function invocations

### Gemini API Console
- Check API usage and quotas
- Monitor request success rate
- Review any API errors

## Environment Variable Management

### To Update API Key Later:
1. Vercel Dashboard > Settings > Environment Variables
2. Edit `GEMINI_API_KEY`
3. Update value
4. **Important:** Redeploy for changes to take effect

### Multiple Environments:
- **Production:** Live app API key
- **Preview:** Same or separate key for PR previews
- **Development:** Same or separate key for dev builds

## Security Reminders

⚠️ **Never commit `.env` to Git**
⚠️ **Never share API keys publicly**
⚠️ **Rotate keys if accidentally exposed**
✅ **Use Vercel environment variables for secrets**
✅ **Keep `.gitignore` updated**

## Quick Reference

| What | Where |
|------|-------|
| Deploy | https://vercel.com/new |
| Logs | Vercel Dashboard > Logs |
| Env Vars | Vercel Dashboard > Settings > Environment Variables |
| Redeploy | Vercel Dashboard > Deployments > Redeploy |
| Local Test | `npm run test:gemini` |
| Dev Server | `npm run dev` |

## Support Resources

- **Vercel Docs:** https://vercel.com/docs
- **Gemini API Docs:** https://ai.google.dev/docs
- **Project Files:**
  - `QUICK_START.md` - Quick deployment guide
  - `README_DEPLOYMENT.md` - Detailed deployment instructions
  - `VERCEL_DEPLOYMENT_GUIDE.md` - Step-by-step Vercel guide

---

## 🎉 Ready to Deploy!

Your MediRun app is fully configured and ready for Vercel deployment. The Gemini AI chatbot will work seamlessly in production once you add the environment variable.

**Next Step:** Follow the "Vercel Deployment Steps" above or see `QUICK_START.md` for the fastest deployment method.

Good luck with your deployment! 🚀
