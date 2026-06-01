# MindEase Backend API

Simple Node.js/Express API server for the MindEase stress management application.

## Getting Started

### Prerequisites
- Node.js 16+
- npm

### Installation

1. **Navigate to server directory**
```bash
cd server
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

Server will run on http://localhost:3000

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server status.

### Quiz Results
```
POST /api/quiz-results
Content-Type: application/json

{
  "score": 15,
  "percentage": 50,
  "answers": { "q1": 1, "q2": 2, ... },
  "questionsCount": 10
}
```

Returns: `{ success: true, id: timestamp }`

### Get Quiz Results
```
GET /api/quiz-results/:id
```

### Newsletter Subscription
```
POST /api/newsletter/subscribe
Content-Type: application/json

{
  "email": "user@example.com"
}
```

### Contact Message
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Feedback",
  "message": "Great app!"
}
```

### Admin Endpoints
```
GET /api/admin/results
GET /api/admin/messages
GET /api/admin/subscribers
```

**Note**: Add authentication middleware in production!

## Data Storage

By default, data is stored in:
- `data/result-*.json` - Quiz results
- `data/message-*.json` - Contact messages
- `data/subscribers.json` - Newsletter subscribers

Replace with a database (MongoDB, PostgreSQL, etc.) for production.

## Deployment

### Heroku
```bash
heroku create mindease-api
git push heroku main
```

### Railway
```bash
railway up
```

### Vercel
```bash
npm i -g vercel
vercel
```

## Next Steps
- Add database integration (MongoDB, PostgreSQL)
- Add authentication and authorization
- Add email notifications
- Add data validation and error handling
- Add rate limiting
- Add logging
- Add API documentation with Swagger/OpenAPI
