# Setup Guide - AI Decision Helper

This guide will walk you through setting up the AI Decision Helper application step by step.

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Getting Your API Key](#getting-your-api-key)
3. [Installation Steps](#installation-steps)
4. [Configuration](#configuration)
5. [Running the Application](#running-the-application)
6. [Troubleshooting](#troubleshooting)

## System Requirements

- **Node.js**: Version 14.0 or higher
- **npm**: Version 6.0 or higher (comes with Node.js)
- **Operating System**: Windows, macOS, or Linux
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)
- **Internet Connection**: Required for AI features

### Checking Your Node.js Version

Open your terminal and run:
```bash
node --version
npm --version
```

If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/).

## Getting Your API Key

1. Visit [Anthropic's website](https://www.anthropic.com)
2. Sign up for an account or log in
3. Navigate to your API settings
4. Generate a new API key
5. **IMPORTANT**: Copy and save this key securely - you won't be able to see it again!

**Note**: API usage may incur costs. Check Anthropic's pricing page for details.

## Installation Steps

### 1. Clone or Download the Repository

If you have git:
```bash
git clone <repository-url>
cd ai-decision-helper
```

Or download and extract the ZIP file.

### 2. Install Backend Dependencies

Navigate to the project root and run:
```bash
npm install
```

This will install all server-side dependencies including:
- express (web server)
- @anthropic-ai/sdk (AI integration)
- cors (API security)
- dotenv (environment configuration)

### 3. Install Frontend Dependencies

Navigate to the client folder and install:
```bash
cd client
npm install
cd ..
```

This installs React and related frontend libraries.

**Alternative**: Install everything at once from the root:
```bash
npm run install-all
```

## Configuration

### 1. Create Environment File

Copy the example environment file:
```bash
cp .env.example .env
```

### 2. Add Your API Key

Open `.env` in a text editor and add your Anthropic API key:

```env
ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
PORT=3001
```

Replace `sk-ant-your-actual-api-key-here` with your actual key.

### 3. Verify Data Directory

The app will automatically create a `data/` directory for storing profiles. Make sure you have write permissions in the project directory.

## Running the Application

### Option 1: Run Everything Together (Recommended)

From the project root:
```bash
npm run dev
```

This starts both:
- Backend server on http://localhost:3001
- Frontend app on http://localhost:3000

### Option 2: Run Separately

**Terminal 1 - Backend**:
```bash
npm run server
```

**Terminal 2 - Frontend** (in a new terminal):
```bash
npm run client
```

### First Time Access

1. Open your browser to http://localhost:3000
2. You should see the AI Decision Helper welcome screen
3. Create your first profile to get started!

## Troubleshooting

### Issue: "Cannot find module 'express'"

**Solution**: Install dependencies
```bash
npm install
cd client && npm install
```

### Issue: "ANTHROPIC_API_KEY is not defined"

**Solution**:
1. Make sure `.env` file exists in the project root
2. Check that your API key is correctly entered
3. Restart the server after modifying `.env`

### Issue: "Port 3000 is already in use"

**Solution**:
1. Kill the process using port 3000, or
2. Change the port in `client/package.json`:
   ```json
   "start": "PORT=3002 react-scripts start"
   ```

### Issue: "Failed to fetch" or API errors

**Solution**:
1. Verify your internet connection
2. Check that the backend is running (http://localhost:3001/api/health should return status)
3. Verify your API key is valid
4. Check Anthropic's status page for service issues

### Issue: Backend crashes with API errors

**Solution**:
1. Check your API key is valid
2. Verify you have API credits/quota available
3. Check the error message for specific details
4. Review Anthropic's API documentation

### Issue: Blank white screen

**Solution**:
1. Check browser console for errors (F12)
2. Make sure both frontend and backend are running
3. Try clearing browser cache
4. Verify all dependencies installed correctly

### Issue: "Module not found" errors in React

**Solution**:
```bash
cd client
rm -rf node_modules package-lock.json
npm install
```

## Data Management

### Where is my data stored?

All your profile data is stored in:
```
/data/profiles.json
```

### Backing up your data

Simply copy the `data/` folder to back up your profiles:
```bash
cp -r data/ data_backup/
```

### Resetting the application

To start fresh:
```bash
rm -rf data/profiles.json
```

The app will create a new file on next use.

## Production Deployment

For production deployment:

1. **Build the frontend**:
```bash
cd client
npm run build
```

2. **Set up environment variables** on your server

3. **Use a process manager** like PM2:
```bash
npm install -g pm2
pm2 start server/index.js
```

4. **Set up a reverse proxy** (nginx/Apache)

5. **Use HTTPS** for security

6. **Consider database migration** from JSON to PostgreSQL/MongoDB

## Getting Help

If you encounter issues not covered here:

1. Check the main README.md
2. Review error messages carefully
3. Check Anthropic's documentation
4. Open an issue on the repository

## Next Steps

Once setup is complete:
1. Create your profile
2. Add your life history
3. Run AI analysis
4. Start exploring what-if scenarios!

---

Enjoy using AI Decision Helper! 🎯
