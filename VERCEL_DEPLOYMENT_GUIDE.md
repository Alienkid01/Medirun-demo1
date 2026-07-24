# Vercel Deployment Guide for MediRun

## Prerequisites
- A Vercel account (sign up at https://vercel.com)
- Your Gemini API key: `AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw`

## Step 1: Push Your Code to GitHub
Make sure your code is pushed to a GitHub repository.

## Step 2: Import Project to Vercel

1. Go to https://vercel.com/dashboard
2. Click "Add New" > "Project"
3. Select your GitHub repository
4. Vercel will auto-detect the framework settings

## Step 3: Configure Environment Variables

**CRITICAL:** Before deploying, you MUST add the environment variable:

1. In the project configuration screen, scroll to "Environment Variables"
2. Add the following variable:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** `AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw`
   - **Environment:** Select all (Production, Preview, Development)

3. Click "Add" to save the variable

## Step 4: Deploy

1. Click "Deploy" button
2. Wait for the build to complete (usually 2-3 minutes)
3. Once deployed, Vercel will provide you with a URL like: `https://your-app.vercel.app`

## Step 5: Test the AI Chatbot

1. Open your deployed app
2. Click on the AI Health Concierge button (floating action button)
3. Try asking a question like: "What are the side effects of Amoxicillin?"
4. The chatbot should respond using Gemini AI

## Updating Environment Variables After Deployment

If you need to update the API key later:

1. Go to your project dashboard on Vercel
2. Click "Settings" tab
3. Click "Environment Variables" in the left sidebar
4. Find `GEMINI_API_KEY` and click "Edit"
5. Update the value and save
6. **Important:** Redeploy your app for changes to take effect
   - Go to "Deployments" tab
   - Click the three dots on the latest deployment
   - Select "Redeploy"

## Troubleshooting

### Chatbot not responding
1. Check Vercel deployment logs for errors
2. Verify the environment variable is set correctly
3. Check the API key is valid

### API endpoints not working
1. Verify `vercel.json` configuration is correct
2. Check the function logs in Vercel dashboard under "Functions" tab

### Build failures
1. Check the build logs in Vercel dashboard
2. Ensure all dependencies are installed
3. Verify TypeScript has no errors by running `npm run lint` locally

## Local Development

To test locally with the same environment:

```bash
# Copy the .env file (already created)
# Install dependencies
npm install

# Run development server
npm run dev

# Visit http://localhost:3000
```

## Support

If you encounter issues, check:
- Vercel function logs: Project > Functions tab
- Browser console for frontend errors
- Network tab to see API request/response
