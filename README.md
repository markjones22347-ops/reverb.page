# reverb.page

A customizable profile website where users can create aesthetic profile pages with themes, links, and background music.

## Tech Stack

- **Frontend**: React (Vite) + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB (Mongoose)

## Project Structure

```
reverb.page/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                 # Express backend
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── package.json            # Root package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (for cloud database)
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/markjones22347-ops/reverb.page.git
   cd reverb.page
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**

   Create a `.env` file in the `server` directory:
   ```bash
   cd server
   cp .env.example .env
   ```
   
   Edit `.env` with your MongoDB connection string:
   ```
   MONGO_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/reverb
   PORT=5000
   ```

   Create a `.env` file in the `client` directory:
   ```bash
   cd ../client
   cp .env.example .env
   ```
   
   Edit `.env` with your API URL:
   ```
   VITE_API_URL=http://localhost:5000
   ```

4. **Run the development server**
   ```bash
   cd ..
   npm run dev
   ```
   
   This will start both the frontend (http://localhost:3000) and backend (http://localhost:5000).

## Deployment on Render

### 1. Prepare MongoDB Atlas

1. Create a free MongoDB Atlas account
2. Create a new cluster
3. Create a database user with read/write permissions
4. Whitelist all IP addresses (0.0.0.0/0) for simplicity
5. Get your connection string

### 2. Deploy Backend (Web Service)

1. Push your code to GitHub
2. Go to [Render.com](https://render.com) and sign up
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure the web service:
   - **Name**: reverb-backend (or any name you prefer)
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment Variables**:
     - `MONGO_URI`: Your MongoDB connection string
     - `PORT`: `5000`
     - `NODE_ENV`: `production`
6. Click "Deploy Web Service"
7. Wait for deployment to complete and note the service URL

### 3. Deploy Frontend (Static Site)

1. In Render, click "New +" → "Static Site"
2. Connect the same GitHub repository
3. Configure the static site:
   - **Name**: reverb-frontend
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **Environment Variables**:
     - `VITE_API_URL`: Your backend service URL (e.g., `https://reverb-backend.onrender.com`)
4. Click "Deploy Static Site"

### 4. Update Backend to Serve Frontend (Optional)

For a single deployment, you can serve the frontend from the backend:

1. Modify the backend deployment to build the frontend:
   - **Build Command**: `cd ../client && npm install && npm run build && cd ../server && npm install`
   - **Start Command**: `node server.js`
2. The backend already serves static files from `../client/dist` in production mode

## Environment Variables

### Server (.env)
- `MONGO_URI`: MongoDB Atlas connection string
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)

### Client (.env)
- `VITE_API_URL`: Backend API URL (e.g., `http://localhost:5000` for local, `https://your-backend.onrender.com` for production)

## API Endpoints

- `GET /api/profile/:username` - Get a user's profile
- `POST /api/profile` - Create or update a profile

## Features

- **Customizable Themes**: Background color, text color, accent color, and font selection
- **Links**: Add multiple links to your profile
- **Background Music**: Add a music URL that plays on your profile (user-initiated)
- **Live Preview**: See theme changes in real-time while editing
- **No Authentication**: Username-based profiles for v1

## Usage

1. Navigate to the home page to create a new profile
2. Enter your username, bio, and customize your theme
3. Add links and optionally a background music URL
4. Preview your profile before saving
5. Share your profile at `https://your-domain.com/username`

## License

MIT
