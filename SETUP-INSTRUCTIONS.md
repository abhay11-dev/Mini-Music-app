# 🚀 Quick Setup Instructions

## Step 1: Create Project Directory
```bash
mkdir music-distribution-dashboard
cd music-distribution-dashboard
```

## Step 2: Initialize Next.js Project
```bash
npm init -y
npm install next@latest react@latest react-dom@latest bootstrap@latest
npm install --save-dev eslint eslint-config-next
```

## Step 3: Create File Structure
Create the following directory structure:

```
music-distribution-dashboard/
├── components/
├── pages/
│   ├── api/
│   │   └── tracks/
│   └── track/
├── styles/
├── utils/
└── public/
```

## Step 4: Copy All Files
Copy all the provided files into their respective directories:

### Root Files:
- `package.json`
- `next.config.js`
- `.eslintrc.json`
- `.gitignore`

### Components:
- `components/Layout.js`
- `components/Navbar.js`
- `components/ThemeProvider.js`
- `components/LoadingSpinner.js`

### Pages:
- `pages/_app.js`
- `pages/index.js`
- `pages/login.js`
- `pages/dashboard.js`
- `pages/upload.js`
- `pages/track/[id].js`

### API Routes:
- `pages/api/auth.js`
- `pages/api/tracks.js`
- `pages/api/tracks/[id].js`

### Styles:
- `styles/globals.css`

## Step 5: Run the Application
```bash
npm run dev
```

## Step 6: Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## Login Credentials
Use these demo credentials to login:
- **Username**: `admin` | **Password**: `password`
- **Username**: `user` | **Password**: `password`

## 🎉 You're Ready!
The application should now be running with all features working:
- Authentication system
- Dashboard with track management
- Upload functionality
- Track details with editing
- Search and filtering
- Dark/Light theme toggle
- Fully responsive design

## Next Steps
1. Test all features
2. Customize styling if needed
3. Deploy to Vercel or your preferred platform
4. Submit your assignment!

## Troubleshooting
If you encounter any issues:
1. Make sure all files are in the correct directories
2. Check that all dependencies are installed
3. Ensure Node.js version is 18 or higher
4. Clear browser cache if styles don't load properly