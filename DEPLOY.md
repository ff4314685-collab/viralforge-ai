# ⚡ ViralForge AI — Free Deployment Guide

## Ye Files Hain:
```
App.jsx          → React Frontend
api/generate.py  → Backend (Groq + Edge-TTS + Pexels)
requirements.txt → Python packages
vercel.json      → Vercel config
.env.example     → Environment variables template
```

## Free Stack (Zero Cost):
| Service | Use | Cost |
|---|---|---|
| Groq API | AI Script | FREE |
| Edge-TTS | Voiceover | FREE |
| Pexels API | Videos | FREE |
| Cloudinary | Storage | FREE |
| Vercel | Hosting | FREE |

---

## Step 1 — Free Accounts Banao

1. **Groq** → console.groq.com → API Keys
2. **Pexels** → pexels.com/api
3. **Cloudinary** → cloudinary.com (free 25GB)
4. **Vercel** → vercel.com (GitHub se login)

---

## Step 2 — GitHub Pe Upload Karo

1. github.com → New Repository → "viralforge-ai"
2. Ye sab files upload karo:
   - App.jsx
   - api/generate.py
   - requirements.txt
   - vercel.json

---

## Step 3 — Vercel Pe Deploy

1. vercel.com → "New Project"
2. GitHub repo select karo
3. "Environment Variables" mein yeh daalo:

```
GROQ_API_KEY          = tumhari_groq_key
PEXELS_API_KEY        = tumhari_pexels_key
CLOUDINARY_CLOUD_NAME = tumhara_cloud_name
CLOUDINARY_API_KEY    = tumhari_cloudinary_key
CLOUDINARY_SECRET     = tumhara_cloudinary_secret
```

4. "Deploy" click karo!

---

## Done! 🎉
Tumhari live website milegi:
`https://viralforge-ai.vercel.app`
