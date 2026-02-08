# GN Dashboard

This is a decoupled application with a React frontend and a Node.js/Express backend.

## Structure
- `frontend/`: Vite-based React application.
- `backend/`: Node.js Express API with Prisma ORM.
- `nginx/`: Nginx configuration for reverse proxy.
- `docker-compose.yml`: Docker orchestration for the entire stack.

## Getting Started
To run the application using Docker:
\`\`\`bash
docker-compose up --build
\`\`\`
The application will be available at `http://localhost`.
