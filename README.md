# Polling App

A modern Next.js polling application with real-time voting, built with TypeScript, Tailwind CSS, and Supabase.

## Features

- 🔐 **User Authentication** - Secure login/registration with Supabase Auth
- 📊 **Create Polls** - Easy poll creation with multiple options
- 🗳️ **Vote on Polls** - One vote per user per poll
- 📈 **Real-time Results** - See voting results as they happen
- 📱 **Responsive Design** - Mobile-first design with Tailwind CSS
- ⚡ **Built with Next.js 14** - Modern React framework with App Router
- 🎯 **TypeScript** - Full type safety throughout the application
- 🔒 **Row Level Security** - Secure database access with Supabase RLS

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Database, Auth, Real-time)
- **State Management**: React Hooks
- **Authentication**: Supabase Auth with JWT tokens

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   │   ├── login/         # Login page
│   │   └── register/      # Registration page
│   ├── dashboard/         # User dashboard
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # Reusable components
│   ├── LoginForm.tsx      # Login form component
│   ├── RegisterForm.tsx   # Registration form component
│   └── Navigation.tsx     # Navigation component
├── lib/                    # Library code
│   ├── supabase.ts        # Supabase client & types
│   └── api.ts             # API utilities
├── types/                  # TypeScript definitions
│   └── auth.ts            # Authentication types
└── utils/                  # Utility functions
    └── auth.ts            # Authentication utilities
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd restAPIapp1
```

2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key

4. Create environment variables:
```bash
cp env.example .env.local
```

5. Update `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

6. Set up the database:
   - Go to your Supabase project SQL Editor
   - Run the contents of `supabase-schema.sql` to create the necessary tables

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key | Yes |

## Database Schema

The app uses the following Supabase tables:

- **profiles** - User profile information
- **polls** - Poll metadata and settings
- **poll_options** - Individual poll options
- **votes** - User votes on poll options

### Row Level Security (RLS)

All tables have Row Level Security enabled with policies that ensure:
- Users can only access their own data
- Polls are publicly viewable but only editable by creators
- Users can only vote once per poll
- Secure authentication throughout

## Authentication Flow

1. **Registration**: Users create accounts with email/password
2. **Email Verification**: Supabase sends verification emails
3. **Login**: Users authenticate with verified credentials
4. **Session Management**: JWT tokens managed by Supabase
5. **Protected Routes**: Dashboard and poll management require authentication

## Polling Features

### Creating Polls
- Users can create polls with multiple options
- Set expiration dates (optional)
- Rich text descriptions

### Voting
- One vote per user per poll
- Real-time vote counting
- Secure voting with authentication

### Results
- Live vote counts
- Percentage calculations
- Visual result display

## API Endpoints

The app integrates with Supabase for all data operations:

- **Authentication**: `supabase.auth.*`
- **Profiles**: `supabase.from('profiles')`
- **Polls**: `supabase.from('polls')`
- **Votes**: `supabase.from('votes')`

## Customization

### Styling
- Modify `tailwind.config.js` for theme customization
- Update `src/app/globals.css` for global styles

### Components
- Edit form components in `src/components/`
- Modify page layouts in `src/app/`

### Database
- Update `supabase-schema.sql` for schema changes
- Modify RLS policies in Supabase dashboard

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically on push

### Other Platforms
- Set environment variables
- Build and deploy the Next.js app
- Ensure Supabase project is accessible

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
