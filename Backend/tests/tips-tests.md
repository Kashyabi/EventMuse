# Planning tips (CRUD + RBAC) test cases

| # | Request | Expected |
|---|---------|----------|
| 1 | Not logged in: GET /api/admin/tips | 401 |
| 2 | User: GET /api/admin/tips | 403 |
| 3 | Admin: POST /api/admin/tips `{ "title": "Set a buffer", "tip": "Keep 10% of the budget for surprises." }` | 201 |
| 4 | Admin: POST /api/admin/tips with empty title | 400 |
| 5 | Admin: GET /api/admin/tips | 200, list includes the new tip |
| 6 | Admin: PUT /api/admin/tips/:id with new tip text | 200 |
| 7 | Admin: PUT /api/admin/tips/9999 | 404 |
| 8 | Admin: DELETE /api/admin/tips/:id | 200 |
| 9 | Admin: DELETE /api/admin/tips/abc | 400 |
