# Mini Music Distribution Dashboard

A complete Next.js application for managing music tracks with authentication, CRUD operations, and responsive design.

## 🚀 Features

### Core Features
- ✅ Mock Authentication System
- ✅ Dashboard with Track Management
- ✅ Track Upload Form
- ✅ Dynamic Track Details Pages
- ✅ Responsive Design (Mobile/Tablet/Desktop)
- ✅ Next.js API Routes for Data Management

### Bonus Features
- ✅ Search and Filter Functionality
- ✅ Dark/Light Theme Switcher
- ✅ LocalStorage for Session & Theme Persistence
- ✅ Professional Bootstrap UI
- ✅ Form Validation
- ✅ Loading States
- ✅ Error Handling

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (Latest Stable)
- **Styling**: Bootstrap 5.3
- **State Management**: React Hooks (useState, useEffect, useContext)
- **Storage**: LocalStorage for persistence
- **Icons**: Bootstrap Icons
- **Responsive**: Mobile-first Bootstrap Grid

## 📁 Project Structure

```
music-distribution-dashboard/
├── components/
│   ├── Layout.js
│   ├── Navbar.js
│   ├── ThemeProvider.js
│   └── LoadingSpinner.js
├── pages/
│   ├── api/
│   │   ├── tracks.js
│   │   ├── auth.js
│   │   └── tracks/[id].js
│   ├── track/
│   │   └── [id].js
│   ├── _app.js
│   ├── index.js
│   ├── login.js
│   ├── dashboard.js
│   └── upload.js
├── styles/
│   └── globals.css
├── utils/
│   └── auth.js
└── public/
    └── (static assets)
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd music-distribution-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Mock Login Credentials
- **Username**: `admin` or `user`
- **Password**: `password`

## 📱 Responsive Design

The application is fully responsive and tested on:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🎨 Theme System

- **Light Theme**: Default Bootstrap theme
- **Dark Theme**: Custom dark mode implementation
- **Persistence**: Theme preference saved in localStorage

## 🔍 API Endpoints

### Tracks API (`/api/tracks`)
- `GET /api/tracks` - Get all tracks with optional search
- `POST /api/tracks` - Create new track
- `GET /api/tracks/[id]` - Get specific track
- `PUT /api/tracks/[id]` - Update track
- `DELETE /api/tracks/[id]` - Delete track

### Authentication API (`/api/auth`)
- `POST /api/auth` - Mock login validation

## 🧪 Features Implementation

### 1. Authentication System
- Mock login with username/password validation
- Session management with localStorage
- Protected routes with authentication middleware
- Automatic redirect to login for unauthenticated users

### 2. Dashboard Management
- Track listing in responsive table format
- Real-time search and filter functionality
- Status management (Active/Pending/Inactive)
- Sort by various columns
- Pagination for large datasets

### 3. Track Management
- Create new tracks with form validation
- Edit existing track details
- Delete tracks with confirmation
- Dynamic routing for track details
- File upload simulation

### 4. User Experience
- Loading spinners for async operations
- Success/error notifications
- Form validation with helpful messages
- Mobile-optimized navigation
- Keyboard accessibility

## 🎯 Code Quality Features

### Component Architecture
- Functional components with hooks
- Custom hooks for shared logic
- Context API for global state
- Modular component structure

### Performance Optimization
- Next.js automatic code splitting
- Image optimization ready
- Lazy loading implementation
- Efficient state management

### Best Practices
- TypeScript-ready structure
- ESLint configuration
- Responsive design patterns
- SEO-friendly structure

## 🔧 Customization

### Adding New Track Fields
1. Update the track schema in `/pages/api/tracks.js`
2. Modify the upload form in `/pages/upload.js`
3. Update the dashboard table in `/pages/dashboard.js`

### Theme Customization
1. Modify CSS variables in `/styles/globals.css`
2. Update theme colors in `ThemeProvider.js`
3. Add new Bootstrap utility classes

### API Extension
1. Create new API routes in `/pages/api/`
2. Add corresponding frontend functions
3. Update state management as needed

## 📋 TODO / Future Enhancements

- [ ] Real file upload with progress bars
- [ ] Advanced analytics dashboard
- [ ] User role management
- [ ] Export functionality
- [ ] Real-time notifications
- [ ] Integration with music streaming APIs

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Other Platforms
```bash
npm run build
npm start
```

## 📄 License

This project is created for educational and assessment purposes.

---

## 💡 Development Approach

This project demonstrates:
- **Modern React Patterns**: Hooks, Context, Functional Components
- **Next.js Best Practices**: API Routes, Dynamic Routing, SSR-ready
- **Professional UI/UX**: Bootstrap integration, responsive design
- **Code Organization**: Modular structure, reusable components
- **Performance**: Optimized rendering, efficient state management

Built with attention to detail and industry best practices for a production-ready application.