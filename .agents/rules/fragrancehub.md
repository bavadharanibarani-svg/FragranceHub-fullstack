# FragranceHub - Project Rules

## 1. Development Approach
- Work in small, manageable steps.
- Explain each change in simple language.
- Do not modify multiple files unnecessarily.
- Test each feature before moving to the next step.

## 2. API Naming
- Follow REST API conventions.
- Use meaningful resource-based endpoint names.
- Use appropriate HTTP methods such as GET, POST, PUT, PATCH and DELETE.

## 3. Data Validation
- Use Zod to validate incoming data.
- Return clear validation error messages.
- Never trust unvalidated user input.

## 4. Security
- Never commit passwords, API keys or secrets.
- Store sensitive values in environment variables.
- Keep `.env` out of Git.
- Use `.env.example` to document required environment variables.