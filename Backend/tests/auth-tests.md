# Authentication test cases

| # | Request | Expected |
|---|---------|----------|
| 1 | POST /api/auth/register (user) | 201 |
| 2 | POST /api/auth/register (admin, correct code) | 201 |
| 3 | Register same email again | 409 |
| 4 | Register admin with wrong code | 403 |
| 5 | Register with 3-character password | 400 |
| 6 | Login with wrong password | 401 |
| 7 | Login as user, cookie set | 200 |
| 8 | User: GET /api/auth/me, GET /api/user/profile | 200, 200 |
| 9 | User: GET /api/admin/dashboard | 403 |
| 10 | Admin: GET /api/admin/dashboard | 200 |
| 11 | Admin: GET /api/user/profile | 403 |
| 12 | Logout, then GET /api/auth/me | 200, 401 |

All cases passed in Postman.
