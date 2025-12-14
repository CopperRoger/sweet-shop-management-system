# Sweet Shop Management System

This project is a Sweet Shop Management System built as part of a Test-Driven Development (TDD) kata.
The focus of this submission is backend correctness, API design, and automated testing, rather than UI polish.

---

## Tech Stack

### Backend
- Node.js
- Express
- JWT Authentication
- Jest + Supertest for testing

### Database
- In-memory data store (for simplicity and speed under time constraints)

> Note: The storage layer is isolated and can be replaced with MongoDB or another persistent database without changing API contracts or tests.

---

## Features Implemented

### Authentication
- User registration
- User login
- JWT token generation

### Sweets Management
- Add a sweet
- List all sweets
- Purchase a sweet (inventory decrement)

Each sweet has:
- id
- name
- category
- price
- quantity

---

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Sweets
- `POST /api/sweets`
- `GET /api/sweets`
- `POST /api/sweets/:id/purchase`

---

## Testing Approach

This project follows a pragmatic TDD approach:

- Tests are written using Jest and Supertest
- API behavior is validated through integration-style tests
- Each core feature (auth, sweets, purchase) is covered by tests
- Tests remain passing throughout development

The goal was to ensure correctness and confidence while moving quickly.

---

## Running the Project

### Backend

```bash
cd backend
npm install
npx jest
node src/server.js
```

## Testing Approach

This project follows a pragmatic Test-Driven Development (TDD) approach with a focus on backend API correctness.

- Automated tests are written using **Jest** and **Supertest**
- Tests validate API behavior at the HTTP layer (integration-style tests)
- Core workflows such as authentication, sweets creation, listing, and purchase are covered
- Tests ensure correct status codes, response shapes, and state transitions (e.g., inventory decrement)
- The test suite is designed to be fast, repeatable, and easy to run locally

Given the limited time window, the emphasis was placed on covering critical business flows with meaningful tests rather than exhaustive edge-case testing.

## My AI Usage

I used **ChatGPT** as an AI pair programmer during the development of this project.

Specifically, I used it to:
- Plan the overall project structure and API design
- Draft initial test cases for core backend functionality
- Debug runtime and tooling issues during setup
- Refine commit structure and documentation
- Improve clarity and completeness of the README

All AI-generated suggestions were reviewed, adapted, and integrated by me.
AI was used as an assistive tool to improve development speed and decision-making, while ensuring I fully understood and owned the final code.
