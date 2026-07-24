# ⚡ Quick Start - Deploy MediRun to Vercel

## 🎯 Your Gemini API Key
```
AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw
```

## 🚀 Deploy in 3 Steps

### 1️⃣ Test Locally (Optional but Recommended)
```bash
cd Medirun-demo1
npm install
npm run test:gemini
npm run dev
```
Visit http://localhost:3000 and test the AI chatbot

### 2️⃣ Deploy to Vercel
Visit: https://vercel.com/new

- Import your GitHub repository
- **ADD ENVIRONMENT VARIABLE:**
  - Name: `GEMINI_API_KEY`
  - Value: `AQ.Ab8RN6IL4C7gu5TchJQAKnV84t7ZW2fV27B_mZqpFrOskujwDw`
- Click Deploy

### 3️⃣ Test Your Live App
- Open your Vercel URL
- Click the AI Health Concierge button
- Ask: "What are the side effects of Amoxicillin?"

## ✅ That's It!

Your AI chatbot should now be working on Vercel production!

---

**Need more details?** See `README_DEPLOYMENT.md`

**Having issues?** See `VERCEL_DEPLOYMENT_GUIDE.md` troubleshooting section
