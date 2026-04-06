# Backend Development Skill (Express + Node.js + MongoDB)

This skill describes the patterns and standards for building the backend in this project.

## Directory Structure
- `src/controllers/`: Handle HTTP requests and return responses.
- `src/models/`: Define Mongoose schemas and models.
- `src/routes/`: Define API endpoints and links them to controllers.
- `src/services/`: Contain business logic and database interactions.
- `src/validations/`: Joi/Zod schemas for request validation.
- `src/middlewares/`: Express middlewares (Auth, Upload, Error Handling).

## Key Patterns

### 1. Controller Pattern
Use `async/await` and centralized error handling (try/catch or wrappers).
```javascript
const exampleController = async (req, res, next) => {
  try {
    const data = await exampleService.getData();
    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};
```

### 2. Route Definition
Prefix all API routes with `/api`.
```javascript
const router = require('express').Router();
router.get('/items', controller.getItems);
module.exports = router;
```

### 3. Database Connection
Connection is managed in `src/database/connect.js`. Ensure `MONGODB_URL` is set in `.env`.

### 4. File Uploads
Use the `upload` middleware located in `src/middlewares/upload.middleware.js` for handling `multipart/form-data`.
