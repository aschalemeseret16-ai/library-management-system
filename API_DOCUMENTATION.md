# API Documentation

## Authentication

All endpoints (except `/auth/*`) require a valid JWT token in the `Authorization` header:

```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error (dev only)"
}
```

## Status Codes

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Endpoints

### Auth
- `POST /auth/login` - Login
- `POST /auth/register` - Register
- `POST /auth/forgot-password` - Reset password

### Books
- `GET /books` - List all books
- `GET /books/:id` - Get book details
- `POST /books` - Create book (staff/admin)
- `PUT /books/:id` - Update book (staff/admin)
- `DELETE /books/:id` - Delete book (admin)

### Members
- `GET /members` - List all members
- `GET /members/:id` - Get member details
- `POST /members` - Create member (staff/admin)
- `PUT /members/:id` - Update member (staff/admin)
- `DELETE /members/:id` - Delete member (admin)

### Loans
- `GET /loans` - List all loans
- `POST /loans` - Create loan (staff/admin)
- `GET /loans/:id` - Get loan details
- `PATCH /loans/:id/return` - Return loan (staff/admin)

### Admin
- `GET /admin/statistics` - System stats
- `GET /admin/users` - List users
- `GET /admin/reports/loans` - Loans report
- `GET /admin/reports/fines` - Fines report
- `GET /admin/fines` - List fines
- `PATCH /admin/fines/:id/waive` - Waive fine

### Member
- `GET /member/profile` - My profile
- `GET /member/loans` - My loans
- `GET /member/fines` - My fines
- `GET /member/catalog` - Book catalog
