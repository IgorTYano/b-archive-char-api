# B-Archive Characters API

An API REST for managing Blue Archive characters and their stats. Built with Node.js, Express, and TypeScript.

## Features

- Create, read, update, and delete records (CRUD)
- Built with TypeScript for type safety
- API REST design
- CORS enabled
- JSON request/response format

## Technologies

- **Runtime**: Node.js
- **Language**: TypeScript
- **Web Framework**: Express.js
- **Development Tools**: 
  - tsx: TypeScript execution and REPL
  - tsup: TypeScript bundler
  - TypeScript: Type checking and compilation

## Getting Started

### Prerequisites

- Node.js (v16 or later)
- npm (v7 or later) or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/b-archive-chars.git
   cd b-archive-chars
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

### Running the Application

#### Development Mode
```bash
npm run start:dev
```
This will start the development server with hot-reload enabled.

#### Production Build
```bash
# Build the application
npm run dist

# Start the production server
npm run start:dist
```

## API Endpoints

### Characters

- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get a specific student by ID
- `POST /api/students` - Create a new student
- `PATCH /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

## Project Structure

```
src/
├── app.ts               # Express application setup
├── server.ts            # Server entry point
├── routes.ts            # API route definitions
├── controllers/         # Request handlers
├── models/              # Data models/interfaces
├── repositories/        # Data access layer
├── services/            # Business logic
├── data/                # Data storage
└── utils/               # Utility functions
```

## Development

- `npm run start:dev` - Start development server
- `npm run start:watch` - Start development server with file watching
- `npm run dist` - Build the application
- `npm run start:dist` - Run the built application

## License

This project is licensed under the ISC License.
