# Minecraft Panel - Dark Theme

A modern Minecraft server management panel with a dark theme built with Next.js and NestJS.

## Features

- 🔐 **JWT Authentication** - Secure login & registration
- ⚙️ **Server Management** - Start/stop/restart servers
- 👥 **Player Management** - Whitelist & ban system
- 📊 **Real-time Monitoring** - Live server stats
- 🎨 **Dark Theme UI** - Modern, sleek interface
- 🚀 **Docker Ready** - Easy deployment

## Tech Stack

### Backend
- **Framework**: NestJS 10
- **Database**: PostgreSQL
- **Auth**: JWT + Passport
- **ORM**: TypeORM

### Frontend
- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local development)

### Installation

1. Clone the repository
```bash
git clone <repo-url>
cd minecraft-panel
```

2. Start with Docker
```bash
docker-compose up -d
```

3. Or run locally
```bash
# Terminal 1: Backend
cd backend
npm install
npm run start:dev

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

### Environment Variables

**Backend (.env)**
```
PORT=8091
DB_HOST=postgres
DB_PORT=5432
DB_USER=minecraft
DB_PASSWORD=minecraft
DB_NAME=minecraft_panel
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

**Frontend (.env.local)**
```
NEXT_PUBLIC_API_URL=http://localhost:8091
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Servers (Protected)
- `GET /servers` - List all servers
- `POST /servers` - Create new server
- `PUT /servers/:id` - Update server
- `DELETE /servers/:id` - Delete server

### Players (Protected)
- `GET /players` - List players
- `POST /players/whitelist` - Add to whitelist
- `POST /players/ban` - Ban player

## Accessing the Panel

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8091
- **Database**: localhost:5432

## Default Credentials

Create an account through the registration page.

## Project Structure

```
minecraft-panel/
├── backend/              # NestJS API
│   ├── src/
│   │   ├── auth/        # Authentication module
│   │   ├── users/       # Users module
│   │   ├── servers/     # Server management
│   │   └── players/     # Player management
│   └── Dockerfile
├── frontend/            # Next.js UI
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx      # Home
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── dashboard/
│   │   └── components/
│   └── Dockerfile
└── docker-compose.yml
```

## Development

### Backend Development
```bash
cd backend
npm run start:dev
```

### Frontend Development
```bash
cd frontend
npm run dev
```

## Building for Production

```bash
# Build both containers
docker-compose build

# Run in production
docker-compose up -d
```

## License

MIT

## Support

For issues and feature requests, please create an issue on GitHub.
