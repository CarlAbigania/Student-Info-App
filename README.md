# Student Info App

A modern web application demonstrating React fundamentals with proper architecture and best practices.

## Features

- **Component-Based Architecture**: Modular and reusable components
- **Props and State Management**: Data flow using React props and useState hook
- **Client-Side Routing**: Navigation between Home and Students pages using React Router
- **API Integration**: Fetches real data from JSONPlaceholder API with error handling
- **Responsive Design**: Mobile-friendly interface
- **Loading States**: User feedback during API calls
- **Error Handling**: Graceful error messages and recovery

## Project Structure

```
student-info-app/
├── src/
│   ├── components/
│   │   ├── HeaderComponent.jsx      # Navigation header
│   │   ├── HeaderComponent.css
│   │   ├── StudentComponent.jsx     # Student card component
│   │   └── StudentComponent.css
│   ├── pages/
│   │   ├── HomePage.jsx             # Home page with featured students
│   │   ├── HomePage.css
│   │   ├── StudentsPage.jsx         # Students directory with API data
│   │   └── StudentsPage.css
│   ├── App.jsx                      # Main app with routing
│   ├── App.css
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles
├── public/                          # Static assets
├── index.html                       # HTML template
├── vite.config.js                   # Vite configuration
└── package.json                     # Dependencies
```

## Installation

1. Navigate to the project directory:

   ```bash
   cd Student-Info-App
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
npm run preview
```

## Components

### HeaderComponent

- Displays app title and navigation
- Links to Home and Students pages
- Responsive navigation bar with styling

### StudentComponent

- Displays student information (name, course, year)
- Toggle button to activate/deactivate student status
- Accepts props: name, course, year, onToggle
- Uses React state for interactive toggle

### HomePage

- Welcome section with hero banner
- Featured students section
- Demonstrates component composition and prop passing
- Uses StudentComponent with local sample data

### StudentsPage

- Fetches student data from JSONPlaceholder API
- Displays data in a formatted table
- Includes loading spinner during data fetch
- Error handling with retry functionality
- Shows 10 students from the API

## Technologies Used

- **React 18**: UI library
- **React Router v6**: Client-side routing
- **Vite**: Fast build tool and development server
- **CSS3**: Styling and animations
- **Fetch API**: HTTP requests

## Code Quality

- Clean, readable code with proper naming conventions
- Proper component structure and separation of concerns
- CSS organized with component-specific stylesheets
- Error handling and loading states implemented
- Responsive design principles followed
