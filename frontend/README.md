# Movie Booking System - Frontend

A modern, responsive React.js frontend for a premium movie booking experience with role-based authentication and seamless seat selection.

## 🎬 Features

### 🎯 Core Features
- **Role-Based Authentication** (ADMIN, OWNER, USER)
- **JWT Token Management** with automatic refresh
- **Movie Browsing** with advanced filtering and search
- **Interactive Seat Selection** with real-time availability
- **Theater & Show Management** for owners
- **Booking History & Analytics** for users and admins
- **Premium UI/UX** with smooth animations

### 🛠️ Technical Stack
- **React 19.2.4** with modern hooks
- **React Router 6** for navigation
- **TailwindCSS 3.3.5** for styling
- **Framer Motion 10** for animations
- **Axios 1.6** for API calls
- **Lucide React** for icons
- **Date-fns** for date handling

### 📱 Responsive Design
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Adaptive layouts

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Backend API running on http://localhost:8080

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

3. **Open browser**
Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.jsx       # Navigation header
│   ├── Footer.jsx       # Footer component
│   ├── MovieCard.jsx    # Movie display card
│   ├── TheaterCard.jsx  # Theater display card
│   ├── ScreenCard.jsx   # Screen display card
│   ├── ShowCard.jsx     # Show display card
│   ├── SeatMap.jsx      # Interactive seat selection
│   ├── BookingSummary.jsx # Booking details
│   ├── Modal.jsx        # Modal component
│   ├── Loader.jsx       # Loading spinner
│   └── Toast.jsx        # Notification system
├── pages/               # Page components
│   ├── Login.jsx        # Login page
│   ├── Register.jsx     # Registration page
│   ├── Home.jsx         # Home page
│   ├── Profile.jsx      # User profile
│   ├── movies/
│   │   ├── MoviesList.jsx    # Movie listing
│   │   └── MovieDetail.jsx   # Movie details
│   ├── booking/
│   │   └── Booking.jsx        # Seat selection & booking
│   ├── admin/
│   │   └── Dashboard.jsx      # Admin dashboard
│   ├── owner/
│   │   └── Dashboard.jsx      # Owner dashboard
│   └── user/
│       └── Dashboard.jsx      # User dashboard
├── contexts/            # React contexts
│   ├── AuthContext.jsx  # Authentication state
│   └── BookingContext.jsx # Booking state
├── services/            # API services
│   └── api.js          # Axios configuration
└── utils/              # Utility functions
```

## 🔐 Authentication & Roles

### User Roles
- **ADMIN**: Manage movies, cities, users
- **OWNER**: Manage theaters, screens, shows
- **USER**: Browse movies, book tickets

### Demo Accounts
```
Admin: admin@moviebooking.com / admin123
Owner: owner@moviebooking.com / owner123
User: user@moviebooking.com / user123
```

## 🎨 UI Components

### MovieCard
- Movie poster with hover effects
- Rating and genre badges
- Quick booking buttons
- Favorite toggle

### SeatMap
- Interactive seat grid (10x12 layout)
- Color-coded seat status
- Real-time availability
- Selection animations

### BookingSummary
- Dynamic pricing calculation
- Booking details review
- Payment integration ready
- Responsive layout

## 📡 API Integration

### Endpoints Used
- `/api/auth/*` - Authentication
- `/api/movies/*` - Movie management
- `/api/theaters/*` - Theater data
- `/api/shows/*` - Show schedules
- `/api/screens/*` - Screen information
- `/api/booked-seats/*` - Booking data

### JWT Flow
1. Login → Store token in localStorage
2. Auto-attach token to all API calls
3. Auto-redirect on token expiry
4. Logout → Clear token and user data

## 🎯 Key Features

### Movie Browsing
- Advanced search and filtering
- Genre, language, rating filters
- Grid and list view modes
- Sorting options

### Seat Selection
- Visual seat map
- Premium vs regular seats
- Real-time availability
- Selection summary

### Booking Flow
1. Select show
2. Choose seats
3. Review booking
4. Payment confirmation
5. Booking confirmation

### Dashboard Features
- **Admin**: User management, movie management, analytics
- **Owner**: Theater management, show scheduling, revenue tracking
- **User**: Booking history, favorites, profile management

## 🎨 Design System

### Colors
- Primary: Blue (#3b82f6)
- Success: Green (#10b981)
- Warning: Yellow (#f59e0b)
- Error: Red (#ef4444)

### Typography
- System fonts for performance
- Responsive font sizes
- Clear hierarchy

### Animations
- Smooth page transitions
- Hover effects
- Loading states
- Micro-interactions

## 🔧 Configuration

### TailwindCSS
- Custom color palette
- Responsive breakpoints
- Component utilities

### API Configuration
- Base URL: http://localhost:8080/api
- Request/response interceptors
- Error handling
- Token management

## 📱 Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🚀 Deployment

### Environment Variables
```bash
VITE_API_BASE_URL=http://localhost:8080/api
```

### Build Commands
```bash
# Development
npm run dev

# Build
npm run build

# Preview
npm run preview

# Lint
npm run lint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the demo accounts
- Review the API documentation
- Test with the backend running

---

**Built with ❤️ using React, TailwindCSS, and Framer Motion**
