summary: build a full-stack MERN Contact Manager where users can add, view, edit, delete, and search contacts.

1. What is React Router?
   A library that lets single-page React apps handle multiple URLs, mapping routes to components without full page reloads.

2. How do you manage form data in React?
   With controlled inputs tied to component state, plus validation and submit handlers. Libraries like React Hook Form are optional.

3. What is useState and useEffect?
   useState stores reactive state. useEffect runs side effects after render (e.g., data fetch, subscriptions, cleanup).

4. How does Express handle routes?
   You register route handlers per HTTP method and path, typically organized via routers and controllers, with middleware for cross-cutting concerns.

5. What is a component in React?
   A reusable, self-contained UI unit that receives props, can hold state, and returns JSX. Components compose to form the app.

6. How can you filter or search items in an array?
   By applying a predicate to each item (e.g., matching a query string) and returning the ones that pass. On the backend, use database search/indexes.

7. Difference between props and state?
   Props are read-only inputs from a parent; state is internal, mutable data that drives re-renders.

8. How do you delete data from MongoDB?
   Expose a DELETE endpoint in the API that removes a document by its identifier; the client calls it and updates the UI accordingly.

9. What is Axios used for?
   A promise-based HTTP client to make API requests, with conveniences like a base URL, interceptors, and automatic JSON handling.

10. How do you structure a CRUD project?

Backend: models (DB schemas), controllers (logic), routes (endpoints), middleware (errors/auth), config/DB connection.

Frontend: pages (Screens), components (reusable UI), a service layer for API calls, app router, and shared styles.
