# Implementation Guide

## Steps to Implement a Feature/Requirement

### 1. Understand the Requirement
- Read the requirement file in the `docs/` folder (e.g., `requirement-1.md`).
- Identify the user story and acceptance criteria.

### 2. Define the Data Model
- Check if a new model or changes to an existing model are needed in `src/app/models/`.
- Define interfaces/types that represent the data.

### 3. Create or Update the Service
- Add business logic and data management in `src/app/services/`.
- Keep services focused on a single responsibility.
- Ensure the service is provided in root (`providedIn: 'root'`).

### 4. Create or Update the Component
- Create new components under `src/app/components/`.
- Each component should have its own folder with `.ts`, `.html`, and `.css` files.
- Import the necessary modules (e.g., `CommonModule`, `FormsModule`).
- Use standalone components.

### 5. Wire Up the App
- Import and add the new component to the parent component (e.g., `app.ts`).
- Update routing in `app.routes.ts` if navigation is needed.

### 6. Test
- Run the app with `ng serve` and verify the feature works as expected.
- Add/update unit tests in `.spec.ts` files.
- Run tests with `ng test`.

### 7. Review
- Ensure code follows Angular best practices.
- Check for accessibility and responsiveness.
- Verify no console errors in the browser.

---

## Project Structure Reference

```
src/app/
├── models/        → Data interfaces and types
├── services/      → Business logic and state management
├── components/    → UI components (one folder per component)
├── app.ts         → Root component
├── app.routes.ts  → Routing configuration
└── app.config.ts  → App configuration
```
