Act as a senior MERN Stack Developer and debug my Blogosphere web application, especially the Login and Authentication functionality.

**Login URL:** http://127.0.0.1:5173/login

### Objective
Find the actual cause of the login issue and fix it completely. Do not just change the UI or hide errors.

### 1. Frontend Investigation (React + Vite)
- Inspect the Login component and all related authentication files.
- Verify email, password and role input handling.
- Check form submission and validation.
- Verify API endpoint URLs and Axios/Fetch configuration.
- Fix incorrect API requests, CORS errors and response handling.
- Ensure proper error messages are displayed.

### 2. Backend Investigation (Node.js + Express)
- Inspect server.js/app.js, authentication routes and controllers.
- Verify the login API endpoint and HTTP method.
- Check password hashing and bcrypt comparison.
- Verify JWT token generation and validation.
- Check role-based authentication (Reader and Author).
- Fix incorrect request body parsing and middleware configuration.

### 3. MongoDB Investigation
- Verify MongoDB connection and environment variables.
- Check User model/schema.
- Verify email lookup and password verification.
- Handle missing users, incorrect passwords and database errors.

### 4. Login Functionality
Make sure:
- Reader can log in successfully.
- Author can log in successfully.
- Invalid credentials show a meaningful error.
- Empty fields show validation messages.
- Successful login stores authentication securely.
- JWT authentication works correctly.
- Users redirect to the correct dashboard according to their role.
- Protected routes work correctly.
- Logout functionality works properly.

### 5. Debugging Requirements
- Check browser console errors.
- Check backend terminal errors.
- Check Network tab API requests and responses.
- Identify 404, 401, 403, 500 and CORS errors.
- Fix all import/export errors and incorrect API paths.
- Check frontend and backend port configuration.

### 6. Important Instructions
- First inspect the entire existing project structure.
- Understand the existing code before making changes.
- Do not delete existing features or modify unrelated pages.
- Do not create duplicate authentication systems.
- Do not replace the entire project with a new template.
- Preserve the existing UI and design.
- Never hardcode passwords, JWT secrets or database credentials.
- Use the existing .env configuration.
- Make changes directly in the relevant source files.
- Do not claim something is fixed without testing it.

### 7. Final Verification
Run the frontend and backend, test Reader and Author login, verify API responses, and confirm successful dashboard redirection.

At the end, provide:
1. Actual root cause of the issue.
2. Files modified.
3. Changes made.
4. API endpoints verified.
5. Testing results.
6. Any remaining errors requiring manual configuration.

**My priority is to make the existing Blogosphere login system work correctly without damaging other project functionality.**
