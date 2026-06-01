# MindEase - Stress Management Application

## Overview
MindEase is a comprehensive web application designed to help individuals understand, assess, and manage stress through science-backed strategies and resources.

## Features
- **Stress Assessment Quiz**: Take our 10-question quiz to evaluate your stress levels
- **Educational Content**: Learn about different types of stress and their effects
- **Coping Strategies**: Discover evidence-based techniques for stress management
- **Video Resources**: Access expert-curated educational videos
- **Contact Support**: Reach out with questions or feedback
- **Offline Support**: Works even without internet connection
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## Technology Stack
- **Frontend**: React 19 + Vite
- **Styling**: CSS3 with CSS Variables
- **State Management**: React Context API
- **Icons**: Font Awesome 6
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Node.js 20+ 
- npm 10+

### Installation

1. **Clone the repository**
```bash
cd stressmechanism
```

2. **Install dependencies**
```bash
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

## Available Scripts

### Development
```bash
npm run dev
```
Runs the app in development mode with hot module reloading.

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview
```bash
npm run preview
```
Preview the production build locally before deployment.

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navigation.jsx
│   └── Footer.jsx
├── pages/              # Page components
│   ├── HomePage.jsx
│   ├── AboutPage.jsx
│   ├── CopingTipsPage.jsx
│   ├── VideosPage.jsx
│   ├── ContactPage.jsx
│   └── QuizPage.jsx
├── context/            # Context API setup
│   ├── AppContext.jsx
│   └── useAppContext.js
├── services/           # API and external services
│   └── apiService.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## State Management

The app uses React Context API for state management:

- **AppContext**: Manages quiz results, user data, loading states, and errors
- **useAppContext**: Custom hook for accessing context values

### Key Functions
- `saveQuizResults()`: Save quiz results (API + localStorage)
- `loadQuizResults()`: Retrieve saved results
- `clearQuizResults()`: Clear stored results

## API Integration

The app includes an API service layer for backend communication:

### Endpoints
- `POST /api/quiz-results` - Save quiz results
- `GET /api/quiz-results/:id` - Retrieve quiz results
- `POST /api/newsletter/subscribe` - Newsletter subscription
- `POST /api/contact` - Send contact messages

### Offline Fallback
All API calls have localStorage fallback for offline functionality.

### Configuration
Set `REACT_APP_API_URL` in `.env` to point to your backend:
```
REACT_APP_API_URL=https://your-api.com/api
```

## Deployment

### Netlify

1. **Connect your repository**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your repository

2. **Configuration**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Netlify automatically uses `netlify.toml`

3. **Environment Variables**
   - Go to Site Settings > Build & Deploy > Environment
   - Add your `REACT_APP_API_URL`

4. **Deploy**
   ```bash
   # Or push to your git repository for auto-deployment
   npm run build
   ```

### Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

3. **Configuration**
   - Vercel auto-detects Vite projects
   - Uses `vercel.json` for custom settings
   - Set environment variables in Vercel dashboard

4. **Auto-Deployment**
   - Connect your Git repository
   - Deployments trigger on push

### GitHub Pages

1. **Update vite.config.js**
```javascript
export default {
  base: '/repository-name/',
  // ... rest of config
}
```

2. **Build and deploy**
```bash
npm run build
```

3. **Push `dist` folder to `gh-pages` branch**

## Backend API Setup (Node.js/Express Example)

Here's a basic server setup for the API endpoints:

```javascript
import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// Save quiz results
app.post('/api/quiz-results', (req, res) => {
  const results = req.body
  // Save to database
  res.json({ success: true, id: Date.now() })
})

// Other endpoints...

app.listen(3000, () => console.log('API running on port 3000'))
```

## Performance Optimization

- **Code Splitting**: Pages are lazy-loaded
- **Image Optimization**: Unsplash images with `w` parameter for responsive sizing
- **Caching**: Browser caching enabled via Netlify/Vercel headers
- **Minification**: Vite automatically minifies production builds

## Security

- **CORS Headers**: Configured for API requests
- **CSP Headers**: Implemented via deployment configs
- **Input Validation**: Form inputs validated before API calls
- **XSS Protection**: React automatically escapes content

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Create a feature branch
2. Make your changes
3. Test locally with `npm run dev`
4. Build and test with `npm run build`
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes

## Support

For issues, questions, or feedback:
- Email: hello@mindease.com
- Submit via Contact page: [http://localhost:5173/contact](http://localhost:5173)

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Mental Health Resources](https://www.mentalhealth.gov)
- [Stress Management Guides](https://www.apa.org/topics/stress)

## Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### API connection issues
- Check `REACT_APP_API_URL` in `.env`
- Ensure backend server is running
- Check browser console for CORS errors

### Build errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Deployment fails
- Check Node version matches (20.x)
- Verify `npm run build` works locally
- Check environment variables in deployment platform
- Review deployment logs for specific errors

---

Built with ❤️ for mental health awareness
