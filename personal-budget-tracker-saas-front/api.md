# Personal Budget Tracker API Reference

This document describes all API endpoints exposed in `routes/api.php`, including request/response examples and error behaviors derived from controllers and migrations.

Base URL: {APP_URL}/api

Authentication: Bearer token via Laravel Sanctum for protected endpoints.

Headers for protected requests:
- Authorization: Bearer <access_token>
- Accept: application/json

Common response fields:
- On validation errors: shape varies slightly by controller; see each section.
- On model not found: HTTP 404 with Laravel default JSON (message: "No query results for model...")

---

## Auth

### POST /register
Create a new user. The first registered user becomes an admin; others are regular users.

Request
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Str0ngP@ss!",
  "password_confirmation": "Str0ngP@ss!"
}
```

Success 200
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "admin",
    "created_at": "2025-09-12T10:00:00.000000Z",
    "updated_at": "2025-09-12T10:00:00.000000Z"
  }
}
```

Errors
- 422 (Validation)
```json
{ "errors": { "email": ["The email has already been taken."] } }
```
- 500 (Database or generic)
```json
{ "error": "Registration failed" }
```

---

### POST /login
Obtain an access token.

Request
```json
{ "email": "jane@example.com", "password": "Str0ngP@ss!" }
```

Success 200
```json
{ "access_token": "<token>", "token_type": "Bearer" }
```

Errors
- 422 (Validation or invalid credentials)
```json
{ "errors": { "email": ["Invalid Credentials"] } }
```
- 500 (Generic)
```json
{ "error": "Login failed" }
```

---

### POST /logout (auth)
Invalidate all tokens for the current user.

Request: no body

Success 200
```json
{ "message": "Logged out" }
```

Errors
- 401
```json
{ "message": "No authenticated user" }
```
- 500
```json
{ "error": "Logout failed" }
```

---

### POST /forgot-password
Send a password reset email.

Request
```json
{ "email": "jane@example.com" }
```

Success 200
```json
{ "message": "passwords.sent" }
```

Errors
- 422
```json
{ "message": "The given data was invalid.", "errors": { "email": ["We can't find a user with that email address."] } }
```

---

### POST /reset-password
Reset password. Note: This endpoint expects token and email in the query string; the new password is in the JSON body.

URL example: /reset-password?email=jane@example.com&token=<reset-token>

Request body
```json
{ "password": "NewStr0ngP@ss!", "password_confirmation": "NewStr0ngP@ss!" }
```

Success 200
```json
{ "message": "passwords.reset" }
```

Errors
- 422
```json
{ "message": "The given data was invalid.", "errors": { "email": ["This password reset token is invalid."] } }
```

---

## User

All endpoints require auth: Bearer <token>

### GET /user
Return the authenticated user's profile.

Success 200
```json
{ "id": 1, "name": "Jane Doe", "email": "jane@example.com", "role": "user", "created_at": "...", "updated_at": "..." }
```

Errors
- 401
```json
{ "message": "User not authenticated" }
```
- 500
```json
{ "error": "Failed to fetch profile", "details": "..." }
```

---

### PATCH /user
Update name and/or email.

Request
```json
{ "name": "Jane D.", "email": "jane.d@example.com" }
```

Success 200
```json
{ "id": 1, "name": "Jane D.", "email": "jane.d@example.com", "role": "user", "created_at": "...", "updated_at": "..." }
```

Errors
- 422
```json
{ "error": "Validation failed", "details": { "email": ["The email has already been taken."] } }
```
- 401 / 500
```json
{ "message": "User not authenticated" }
```
```json
{ "error": "Failed to update user", "details": "..." }
```

---

### DELETE /user
Delete the authenticated user account.

Request: no body

Success 200
```json
{ "message": "User deleted Successfully" }
```

Errors
- 401
```json
{ "message": "User not authenticated" }
```
- 500
```json
{ "error": "Failed to delete user", "details": "..." }
```

---

## Categories (auth)

Note: API resource routes are registered; implemented methods are index, store, update, destroy. The show action is not implemented and will return 404.

### GET /categories
List categories owned by the user plus system defaults.

Success 200
```json
[
  { "id": 1, "name": "Food", "user_id": null, "is_default": true, "created_at": "...", "updated_at": "..." },
  { "id": 10, "name": "Groceries", "user_id": 1, "is_default": false, "created_at": "...", "updated_at": "..." }
]
```

---

### POST /categories
Create a user-owned category.

Request
```json
{ "name": "Groceries" }
```

Success 201
```json
{ "id": 10, "name": "Groceries", "user_id": 1, "is_default": false, "created_at": "...", "updated_at": "..." }
```

Errors (Laravel default 422)
```json
{ "message": "The given data was invalid.", "errors": { "name": ["The name field is required."] } }
```

---

### PATCH /categories/{id}
Update a user-owned category's name.

Request
```json
{ "name": "Supermarket" }
```

Success 200
```json
{ "id": 10, "name": "Supermarket", "user_id": 1, "is_default": false, "created_at": "...", "updated_at": "..." }
```

Errors
- 404 if category not owned by user or not found
- 422 validation (Laravel default shape)

---

### DELETE /categories/{id}
Delete a user-owned category (must have no transactions).

Success 200
```json
{ "message": "Category deleted successfully." }
```

Errors
- 400 if category has transactions
```json
{ "message": "Cannot delete category with transactions." }
```
- 404 if not found/unauthorized

---

### GET /categories/{id}
Not implemented in controller. Will return 404 Not Found.

---

## Transactions (auth)

Note: Implemented methods are index, store, update, destroy; show is not implemented and will return 404.

### GET /transactions
Optional filters: type, category_id, start_date, end_date

Example: /transactions?type=expense&category_id=12&start_date=2025-09-01&end_date=2025-09-30

Success 200
```json
[
  {
    "id": 101,
    "user_id": 1,
    "category_id": 12,
    "type": "expense",
    "amount": "54.99",
    "note": "Weekly groceries",
    "transaction_date": "2025-09-05",
    "created_at": "...",
    "updated_at": "...",
    "category": { "id": 12, "name": "Groceries", "user_id": 1, "is_default": false }
  }
]
```

---

### POST /transactions
Create a transaction. Type supports income, expense, and transfer at creation time.

Request
```json
{
  "category_id": 12,
  "type": "expense",
  "amount": 54.99,
  "note": "Weekly groceries",
  "transaction_date": "2025-09-05"
}
```

Success 201
```json
{ "id": 101, "user_id": 1, "category_id": 12, "type": "expense", "amount": "54.99", "note": "Weekly groceries", "transaction_date": "2025-09-05", "created_at": "...", "updated_at": "..." }
```

Errors (Laravel default 422)
```json
{ "message": "The given data was invalid.", "errors": { "type": ["The selected type is invalid."] } }
```

---

### PATCH /transactions/{id}
Update a transaction. Note: update only allows type = income or expense (transfer not allowed here).

Request
```json
{
  "category_id": 12,
  "type": "expense",
  "amount": 57.49,
  "note": "Added tax",
  "transaction_date": "2025-09-05"
}
```

Success 200
```json
{ "id": 101, "user_id": 1, "category_id": 12, "type": "expense", "amount": "57.49", "note": "Added tax", "transaction_date": "2025-09-05", "created_at": "...", "updated_at": "..." }
```

Errors
- 404 if not found/unauthorized
- 422 (validation; Laravel default)

---

### DELETE /transactions/{id}
Delete a transaction.

Success 200
```json
{ "message": "Transaction deleted successfully." }
```

Errors
- 404 if not found/unauthorized

---

### GET /transactions/{id}
Not implemented in controller. Will return 404 Not Found.

---

## Bills (auth)

Routes implemented: index, store, mark-paid. The controller also has destroy(id) but there is no route exposed for DELETE.

### GET /bills
List user's bills. Pending and past-due bills are auto-updated to "overdue" when fetched.

Success 200
```json
[
  { "id": 33, "user_id": 1, "category_id": 15, "name": "Internet", "amount": "49.99", "due_date": "2025-09-10", "status": "overdue", "is_overdue": true, "created_at": "...", "updated_at": "..." }
]
```

---

### POST /bills
Create a bill. Note: No explicit validation in controller; missing required fields may result in 500 from the database.

Request
```json
{ "category_id": 15, "name": "Internet", "amount": 49.99, "due_date": "2025-09-10" }
```

Success 201
```json
{ "id": 33, "user_id": 1, "category_id": 15, "name": "Internet", "amount": "49.99", "due_date": "2025-09-10", "status": "pending", "is_overdue": false, "created_at": "...", "updated_at": "..." }
```

Errors
- 500 if required fields are missing/invalid at DB layer

---

### PATCH /bills/{id}/mark-paid
Mark a bill as paid.

Request: no body

Success 200
```json
{ "id": 33, "user_id": 1, "category_id": 15, "name": "Internet", "amount": "49.99", "due_date": "2025-09-10", "status": "paid", "is_overdue": false, "created_at": "...", "updated_at": "..." }
```

Errors
- 404 if bill not found/unauthorized

---

## Budgets (auth)

Routes implemented: index, store, progress. The controller also has destroy(id) but there is no route exposed for DELETE.

### GET /budgets
List user's budgets.

Success 200
```json
[
  { "id": 7, "user_id": 1, "category_id": 12, "amount_limit": "400.00", "start_date": "2025-09-01", "end_date": "2025-09-30", "created_at": "...", "updated_at": "..." }
]
```

---

### POST /budgets
Create a budget. Note: No explicit validation in controller.

Request
```json
{ "category_id": 12, "amount_limit": 400, "start_date": "2025-09-01", "end_date": "2025-09-30" }
```

Success 201
```json
{ "id": 7, "user_id": 1, "category_id": 12, "amount_limit": "400.00", "start_date": "2025-09-01", "end_date": "2025-09-30", "created_at": "...", "updated_at": "..." }
```

Errors
- 500 if required fields are missing/invalid at DB layer

---

### GET /budgets/{id}/progress
Return budget progress (spent and remaining within date range and category).

Success 200
```json
{
  "budget": { "id": 7, "user_id": 1, "category_id": 12, "amount_limit": "400.00", "start_date": "2025-09-01", "end_date": "2025-09-30" },
  "spent": "123.45",
  "remaining": 276.55
}
```

Errors
- 404 if budget not found/unauthorized

---

## Analytics (auth)

### GET /analytics/monthly-summary
Optional query: month, year (defaults to current).

Example: /analytics/monthly-summary?month=9&year=2025

Success 200
```json
{ "month": "2025-9", "income": "1000.00", "expenses": "600.00", "net": "400.00" }
```

---

### GET /analytics/spending-trends
Optional query: year (default current). Groups expense totals per category per month.

Success 200
```json
[
  { "category_name": "Groceries", "month": 9, "total": "234.50" },
  { "category_name": "Rent", "month": 9, "total": "800.00" }
]
```

---

### GET /analytics/export/csv
Downloads a CSV file of transactions. No body.

Success 200: Content-Type text/csv; Content-Disposition attachment; filename="transactions.csv"

---

### GET /analytics/export/pdf
Downloads a PDF report of transactions. No body.

Success 200: application/pdf; attachment; filename="transactions.pdf"

Errors
- 500 if the view `reports.transactions` is missing or rendering fails

---

## Subscriptions (auth)

### GET /subscriptions/plans
List available plans.

Success 200
```json
{ "plans": [ { "name": "free", "price": 0 }, { "name": "pro", "price": 10 } ] }
```

---

### POST /subscriptions/subscribe
Create or update a subscription for the current user.

Request
```json
{ "plan": "pro" }
```

Success 200
```json
{ "message": "Subscribed Successfully", "subscription": { "id": 5, "user_id": 1, "plan": "pro", "status": "active", "start_date": "2025-09-12", "end_date": "2025-10-12" } }
```

Errors
- 422 (validation; Laravel default)

---

### POST /subscriptions/cancel
Cancel the current user's subscription.

Request: no body

Success 200
```json
{ "message": "Subscription canceled" }
```

Errors
- 404
```json
{ "message": "No active subscription" }
```

---

## Payments

### POST /payment/pay (auth)
Initialize a payment with Chapa. Currency is ETB.

Request (validated)
```json
{ "plan": "pro", "amount": 99 }
```

Success 200
```json
{ "checkout_url": "https://checkout.chapa.co/pay/abcdef", "tx_ref": "CHAPA_66e2c1a9e3f5f" }
```

Errors
- 422 (validation; Laravel default)
```json
{ "message": "The given data was invalid.", "errors": { "plan": ["The selected plan is invalid."], "amount": ["The amount must be at least 1."] } }
```
- 400 (gateway init failure)
```json
{ "error": "Payment initialization failed" }
```

Notes
- Creates a Payment record with status "pending".
- callback_url: {APP_URL}/api/payment/callback
- return_url: {APP_URL}/payment/success

---

### POST /payment/callback
Webhook from Chapa. Verifies by calling Chapa verify API using tx_ref from request.

Request (from gateway)
```json
{ "tx_ref": "CHAPA_66e2c1a9e3f5f" }
```

Success 200
```json
{ "message": "Payment processed" }
```

Behavior
- If verification succeeds, updates Payment to status "success" and paid_at.
- Creates or updates Subscription to status "active" and extends end_date by one month. Plan defaults to "pro" unless provided in `verify.data.meta.plan`.

---

## Admin (auth + role:admin)

### GET /admin/users
List users with their subscription.

Success 200
```json
[ { "id": 1, "name": "Jane", "email": "jane@example.com", "role": "user", "subscription": { "id": 5, "plan": "pro", "status": "active" } } ]
```

---

### GET /admin/users/{id}
Fetch a user by id.

Success 200
```json
{ "id": 2, "name": "John", "email": "john@example.com", "role": "user" }
```

Errors
- 404
```json
{ "message": "User not found" }
```
- 500
```json
{ "error": "Failed to fetch user", "details": "..." }
```

---

### POST /admin/users/{id}/role
Toggle role between user and admin for the given user. No request body.

Success 200
```json
{ "message": "User role changed to admin successfully", "user": { "id": 2, "role": "admin" } }
```

Errors
- 404
```json
{ "message": "User not found" }
```
- 500
```json
{ "error": "Failed to change user role", "details": "..." }
```

---

### DELETE /admin/users/{id}
Delete a user.

Success 200
```json
{ "message": "User deleted successfully" }
```

Errors
- 404
```json
{ "message": "User not found" }
```
- 500
```json
{ "error": "Failed to delete user", "details": "..." }
```

---

### GET /admin/subscriptions
List subscriptions with user relation.

Success 200
```json
[ { "id": 5, "user_id": 1, "plan": "pro", "status": "active", "user": { "id": 1, "name": "Jane" } } ]
```

---

### GET /admin/revenue
Summary metrics for revenue and subscriptions.

Success 200
```json
{
  "total_revenue": "199.00",
  "monthly_revenue": "99.00",
  "active_subscriptions": 10,
  "canceled_subscriptions": 2,
  "total_users": 123,
  "active_users": 8
}
```

---

### GET /admin/log
List admin system logs.

Success 200
```json
[
  { "id": 1, "admin_id": 1, "action": "Changed User Role", "details": { "user_id": 2, "new_role": "admin" }, "admin": { "id": 1, "name": "Super Admin", "email": "admin@example.com" }, "created_at": "..." }
]
```

---

## Notes and schema highlights

- Transactions.type: enum includes income, expense, transfer (transfer allowed on create; update restricts to income/expense).
- Bills.status: pending | paid | overdue. `is_overdue` is computed and appended; pending bills past due become overdue on list.
- Budgets: amount_limit, start_date/end_date define progress window.
- Subscriptions: plan free|pro; status active|canceled|expired.
- Payments: status success|failed|pending; currency defaults to ETB.

## Error shapes by controller style

- AuthController returns `{ errors: { ... } }` on 422 and `{ error: "..." }` on 500.
- UserController returns `{ error: "...", details: {...} }` on failures.
- Resource controllers using `$request->validate(...)` without try/catch use Laravel default 422 shape:
```json
{ "message": "The given data was invalid.", "errors": { "field": ["..."] } }
```
- Model not found will return 404 with default Laravel JSON message.

## Authentication

Use Sanctum tokens returned by /login in the Authorization header:

```
Authorization: Bearer <access_token>
```

Ensure Accept: application/json for proper JSON responses from Laravel.
