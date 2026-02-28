# Mini Job Board - Frontend

A modern, responsive job board application built with React, React Router, and Tailwind CSS.

## Features

- **Browse Job Listings**: View all available jobs with search and filter functionality
- **Search Jobs**: Search by job title or company name
- **Filter Jobs**: Filter by category and location
- **View Job Details**: See complete job information and descriptions
- **Apply for Jobs**: Submit applications with name, email, resume link, and cover note
- **Admin Dashboard**: Create and delete job listings

## Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **API Communication**: Axios
- **State Management**: React Hooks (useState, useEffect)
- **Build Tool**: Vite

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:5000`

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── JobCard.jsx
│   ├── SearchBar.jsx
│   ├── FilterPanel.jsx
│   ├── ApplicationForm.jsx
│   └── JobForm.jsx
├── pages/              # Page components
│   ├── JobListPage.jsx
│   ├── JobDetailPage.jsx
│   └── AdminDashboard.jsx
├── services/           # API service layer
│   └── api.js
├── hooks/              # Custom React hooks
│   └── useJobs.js
├── styles/             # Global styles
│   └── globals.css
├── App.jsx             # Main App component with routing
└── main.jsx            # Application entry point
```

## Routes

- `/` - Job Listings Page
- `/jobs/:id` - Job Detail Page
- `/admin` - Admin Dashboard

## API Integration

The frontend connects to the backend API at `http://localhost:5000/api`

### Endpoints Used:

- `GET /api/jobs` - Fetch all jobs
- `GET /api/jobs/:id` - Fetch single job
- `POST /api/jobs` - Create new job
- `DELETE /api/jobs/:id` - Delete job
- `POST /api/applications` - Submit job application

## Features in Detail

### Job Listings Page

- Displays all available jobs in a responsive grid
- Search functionality for title and company
- Filter by category and location
- Click on any job card to view details

### Job Detail Page

- Complete job information display
- Application form with validation
- Fields: Name, Email, Resume Link, Cover Note
- Form validation with error messages

### Admin Dashboard

- Add new jobs with form
- View all jobs in a table
- Delete jobs with confirmation
- Success/error messages for actions

## Responsive Design

The application is fully responsive and works on:

- Mobile devices (single column)
- Tablets (two columns)
- Desktop (three columns)

## Form Validation

### Application Form:

- Name: Required
- Email: Required, must be valid format
- Resume Link: Required, must be valid URL
- Cover Note: Required

### Job Form:

- Title: Required
- Company: Required
- Location: Required
- Category: Required
- Description: Required

## Error Handling

- User-friendly error messages
- Loading states for async operations
- Validation feedback on forms
- Network error handling

## Success Messages

- "Application submitted successfully" - After job application
- "Job created successfully" - After creating a job
- "Job deleted successfully" - After deleting a job

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
