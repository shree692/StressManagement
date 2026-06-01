# MindEase - Quick Reference Guide

## 🚀 Getting Started

### Local Development (3 steps)

```bash
# Step 1: Install frontend dependencies
npm install

# Step 2: Start development server
npm run dev
# Opens at http://localhost:5173/

# Step 3: Start backend (optional, in new terminal)
cd server
npm install
npm run dev
# Runs at http://localhost:3000/api
```

**Your app is now running!** Navigate to http://localhost:5173/

---

## 📁 What's Included

### Frontend Files
- `index.html` - Main HTML file
- `src/App.jsx` - Main app component
- `src/App.css` - App styling
- `src/main.jsx` - Entry point
- `src/index.css` - Global styles

### Pages (src/pages/)
- `HomePage.jsx` - Landing page
- `AboutPage.jsx` - Company info
- `CopingTipsPage.jsx` - 8 stress management strategies
- `VideosPage.jsx` - Video library with filters
- `ContactPage.jsx` - Contact form
- `QuizPage.jsx` - 10-question stress assessment

### Components (src/components/)
- `Navigation.jsx` - Header with menu
- `Footer.jsx` - Footer section

### Features (src/)
- `context/AppContext.jsx` - State management
- `context/useAppContext.js` - Custom hook
- `services/apiService.js` - API communication

### Backend (server/)
- `index.js` - Express API server
- 7 API endpoints ready to use

### Configuration
- `vite.config.js` - Build configuration
- `netlify.toml` - Netlify deployment
- `vercel.json` - Vercel deployment
- `package.json` - Dependencies and scripts
- `.env.example` - Environment variables template

### Documentation
- `README.md` - Full documentation (2000+ words)
- `DEPLOYMENT.md` - Deployment guides (3000+ words)
- `PROJECT_STATUS.md` - Complete status report
- `COMPLETION_SUMMARY.md` - Project summary
- `server/README.md` - Backend documentation

---

## 🎯 Available Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter (if configured)

# Backend
cd server
npm run dev          # Start API server with auto-reload
npm start           # Start API server
npm install         # Install dependencies
```

---

## 📱 Pages Overview

### Home Page
- Hero section with animated elements
- 6 stress type education cards
- 3 symptom cards
- Statistics and CTAs

### About Page
- Company mission
- Features overview
- Team member profiles
- Value propositions

### Coping Tips Page
- 8 comprehensive strategies:
  1. Deep Breathing
  2. Mindfulness & Meditation
  3. Physical Exercise
  4. Journaling
  5. Social Connection
  6. Time Management
  7. Sleep Hygiene
  8. Relaxation Techniques
- Each with 3 actionable techniques
- Quick daily tips section

### Videos Page
- 8 educational videos
- Category filtering
- Duration information
- Descriptions

### Contact Page
- Contact form
- Contact information
- Business hours
- FAQ section

### Quiz Page (Stress Assessment)
- 10 questions
- Progress bar
- 4 stress level categories
- Personalized recommendations
- Results storage

---

## 🔗 API Endpoints

### Quiz Results
- `POST /api/quiz-results` - Save quiz
- `GET /api/quiz-results/:id` - Get result

### Contact
- `POST /api/contact` - Send message

### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe

### Health Check
- `GET /api/health` - Check API status

### Admin
- `GET /api/admin/results` - View all results
- `GET /api/admin/contacts` - View contacts
- `GET /api/admin/subscribers` - View subscribers

---

## 💾 Environment Variables

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:3000/api
```

### Backend (server/.env)
```
PORT=3000
NODE_ENV=development
```

---

## 🌐 Deploy to Netlify

```bash
# Option 1: Using CLI
npm install -g netlify-cli
netlify deploy --prod

# Option 2: Using GitHub
# 1. Push to GitHub
# 2. Sign up at netlify.com
# 3. Connect GitHub repository
# 4. Auto-deploy on push
```

---

## 🌐 Deploy to Vercel

```bash
# Option 1: Using CLI
npm install -g vercel
vercel --prod

# Option 2: Using GitHub
# 1. Push to GitHub
# 2. Sign up at vercel.com
# 3. Import GitHub project
# 4. Auto-deploy on push
```

---

## 📋 Feature Checklist

### Content Pages
- ✅ 6 full-featured pages
- ✅ Responsive design
- ✅ Mobile navigation
- ✅ Professional styling

### Functionality
- ✅ Stress assessment quiz
- ✅ Contact form
- ✅ Video filtering
- ✅ FAQ section
- ✅ State management

### Technical
- ✅ React + Vite setup
- ✅ Context API integration
- ✅ API service layer
- ✅ Express backend
- ✅ localStorage support
- ✅ Offline fallback

### Deployment
- ✅ Netlify config
- ✅ Vercel config
- ✅ Environment setup
- ✅ Git ready
- ✅ Fully documented

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5173
kill -9 <PID>
```

### Dependencies Issues
```bash
# Clear and reinstall
rm -rf node_modules
npm install
```

### Build Errors
```bash
# Check Node version (need 16+)
node --version

# Clear cache
npm cache clean --force
npm install
```

### API Connection Issues
- Ensure backend is running: `npm run dev` in `server/` folder
- Check `.env` has correct `REACT_APP_API_URL`
- Backend should run on `http://localhost:3000`

---

## 📚 Documentation Files

| File | Content | Size |
|------|---------|------|
| README.md | Features, setup, structure | 2000+ words |
| DEPLOYMENT.md | Deploy guides, backends | 3000+ words |
| PROJECT_STATUS.md | Complete status report | 2000+ words |
| COMPLETION_SUMMARY.md | Project summary | 1500+ words |
| server/README.md | API documentation | 500+ words |

---

## 🚀 Next Steps

### Immediate (Deploy Now)
1. Test locally: `npm run dev`
2. Deploy frontend: Use Netlify or Vercel
3. Deploy backend: Use Heroku or Railway
4. Set environment variables

### Short Term (1-2 weeks)
1. Add user authentication
2. Connect to database
3. Setup analytics
4. Monitor performance

### Long Term (1-3 months)
1. Premium features
2. Mobile app
3. AI recommendations
4. Community features

---

## 💡 Pro Tips

1. **Fast Deployment**: Use GitHub + Netlify for instant deploy
2. **Backend**: Start with file storage, upgrade to database later
3. **Testing**: Test on mobile using `http://your-ip:5173`
4. **Security**: Use environment variables for secrets
5. **Performance**: Build with `npm run build` and test locally first

---

## 🆘 Getting Help

### Documentation
- Full README: Open `README.md`
- Deployment: Open `DEPLOYMENT.md`
- Status Report: Open `PROJECT_STATUS.md`

### External Resources
- React: https://react.dev
- Vite: https://vitejs.dev
- Netlify: https://netlify.com
- Vercel: https://vercel.com

---

## ✅ Before Going Live

- [ ] Test on mobile device
- [ ] Test contact form submission
- [ ] Test quiz functionality
- [ ] Check all links work
- [ ] Verify responsive design
- [ ] Set up environment variables
- [ ] Run production build: `npm run build`
- [ ] Deploy to hosting platform
- [ ] Setup backend (optional)
- [ ] Configure analytics (optional)

---

## 📞 Summary

**Frontend**: React app with 6 pages, fully functional ✅
**Backend**: Express API with 7 endpoints, file-based storage ✅
**Deployment**: Netlify & Vercel configs ready ✅
**Documentation**: 5000+ words of guides ✅

**Status**: Ready for production deployment! 🚀

---

Generated: June 2, 2026
Framework: React 19 + Vite
Status: ✅ Complete
