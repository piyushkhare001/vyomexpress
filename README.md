# VyomXpress Backend

Node.js backend with Express, MySQL, Sequelize, JWT auth, Swagger docs, Winston logging, and Discord slash commands.

## Features
- Signup/login with bcrypt password hashing
- JWT-protected user and service APIs
- MySQL models and migrations with Sequelize
- Discord commands: `/ppcreateuser`, `/ppcreateservice`, `/ppgetuser`
- Swagger docs, health checks, validation, rate limiting, Helmet, CORS
- Console logs plus file logs in `logs/app.log`
## Tech Stack
Node.js, Express.js, MySQL, Sequelize, Discord.js, JWT, Zod, Winston, Swagger UI.
## Setup
```bash
npm install
cp .env.example .env
```
Update `.env` with your database, JWT, and Discord credentials.
For local MySQL:
```sql
CREATE DATABASE vyomxpress;
```
Run:
```bash
npm run db:migrate
npm run bot:commands
npm run dev
```
## Environment
```env
NODE_ENV=development
PORT=5000
API_BASE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=vyomxpress
DB_USER=root
DB_PASSWORD=replace_with_database_password
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
DISCORD_TOKEN=replace_with_discord_bot_token
DISCORD_CLIENT_ID=replace_with_discord_application_id
DISCORD_GUILD_ID=replace_with_test_server_id
```
For Railway or hosted MySQL, put the public connection details into the `DB_*` values.
## API
```http
GET /health
GET /health/ready
POST /api/v1/auth/signup
POST /api/v1/auth/login
GET /api/v1/services
POST /api/v1/services
```
Signup:
```json
{ "username": "piyush", "email": "piyush@example.com", "password": "Pass@1234" }
```
Login:
```json
{ "identifier": "piyush@example.com", "password": "Pass@1234" }
```
Protected routes require `Authorization: Bearer <accessToken>`.
Swagger docs:
```text
http://localhost:5000/api-docs
```
## Scripts
```bash
npm run dev              # Start with nodemon
npm start                # Start with node
npm run db:migrate       # Run migrations
npm run db:migrate:undo  # Undo latest migration
npm run bot:commands     # Register Discord commands
npm run lint             # Run ESLint
npm test                 # Run tests
```
