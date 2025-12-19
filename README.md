# Mini Project React User Management App & Todos App

A modern, responsive user management application built with React, Vite, and Tailwind CSS. This app allows users to register, login, and view a directory of users with detailed profiles. It uses DummyJSON API for backend simulation why im not used https://reqres.in/ because the form swegger im test error!!!! this project include jest testing.

## Features

- User authentication (login/signup)
- User directory with pagination
- Detailed user profiles
- Responsive design for mobile and desktop
- Task management (create, update, delete tasks)
- Protected routes for authenticated users

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS
- **UI Components**: Radix UI, Lucide Icons
- **State Management**: TanStack Query (React Query)
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router
- **Backend Simulation**: DummyJSON API

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd fullstack-react
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add the API URL:
   ```
   VITE_API_URL=https://dummyjson.com
   ```

## Usage

1. Start the development server:

   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:5173`

3. Sign up or log in with test credentials:

   - Username: `emilys`
   - Password: `emilyspass`

4. Start managing your tasks!

## API Endpoints

This app uses DummyJSON API for data simulation:

- Authentication: `/auth/login`, `/auth/register`
- Users: `/users`, `/users/{id}`
- Tasks: `/tasks`

Local tasks are stored in browser's localStorage for offline functionality.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests
- `npm run test:watch` - Run Jest tests in watch mode

## Project Structure

```
src/
├── components/          # Reusable UI components
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── schema/             # Zod validation schemas
├── context/            # React context providers
├── lib/                # Utility functions
└── assets/             # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.
