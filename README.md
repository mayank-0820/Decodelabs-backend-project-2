# DecodeLabs — Project 2: Backend API Development
**Full Stack Industrial Training Kit | Batch 2026**

> *"Build with Integrity. Validate Everything. Communicate Clearly. Respect the Architecture."*

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. (Optional) Dev mode with auto-restart
npm run dev
```

The server runs at **http://localhost:3000**

---

## 📁 Project Structure

```
decodelabs-project2/
├── server.js              ← Entry point — Express app setup
├── package.json
├── data/
│   └── store.js           ← In-memory data store (users + tasks)
├── middleware/
│   ├── logger.js          ← Request logger
│   ├── cors.js            ← CORS headers
│   └── validate.js        ← Input validation (The Gatekeeper Rule)
└── routes/
    ├── users.js           ← /api/users — Full CRUD
    ├── tasks.js           ← /api/tasks — Full CRUD
    └── status.js          ← /api/status — Health check
```

---

## 🔗 API Endpoints

### Root
| Method | Endpoint | Description | Status |
|--------|----------|-------------|--------|
| GET | `/` | API info & welcome | 200 |
| GET | `/api/status` | Health check + all endpoints | 200 |

---

### 👥 Users — `/api/users`

#### GET /api/users
List all users. Filter by role with `?role=intern`

**Response 200:**
```json
{
  "success": true,
  "count": 4,
  "data": [
    { "id": 1, "name": "Arjun Sharma", "email": "arjun@decodelabs.tech", "role": "admin", "createdAt": "2026-05-01" }
  ]
}
```

---

#### GET /api/users/:id
Get a single user by ID.

**Response 200:** Returns user object  
**Response 404:**
```json
{ "success": false, "error": "User with id 99 not found" }
```

---

#### POST /api/users
Create a new user.

**Request Body:**
```json
{
  "name": "Kavya Singh",
  "email": "kavya@decodelabs.tech",
  "role": "intern"
}
```

**Validation Rules:**
- `name` — required, min 2 characters
- `email` — required, valid email format
- `role` — optional, must be: `admin` | `mentor` | `intern`

**Response 201:**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": { "id": 5, "name": "Kavya Singh", ... }
}
```

**Response 400 (validation failed):**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": ["Field \"email\" must be a valid email address"]
}
```

**Response 409 (duplicate email):**
```json
{ "success": false, "error": "A user with this email already exists" }
```

---

#### PUT /api/users/:id
Update a user's fields (partial update supported).

**Request Body:** Any subset of `name`, `email`, `role`

**Response 200:** Returns updated user  
**Response 404:** User not found

---

#### DELETE /api/users/:id

**Response 204:** No content (success)  
**Response 404:** User not found

---

### ✅ Tasks — `/api/tasks`

#### GET /api/tasks
List all tasks. Supports filters:
- `?status=pending` | `in-progress` | `completed`
- `?priority=low` | `medium` | `high`
- `?project=P2`

---

#### GET /api/tasks/:id
Get a single task.

---

#### GET /api/tasks/user/:userId
Get all tasks assigned to a specific user.

---

#### POST /api/tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Add authentication",
  "userId": 2,
  "priority": "high",
  "project": "P2"
}
```

**Validation Rules:**
- `title` — required, min 3 characters
- `userId` — required, must be an integer, user must exist
- `priority` — optional: `low` | `medium` | `high`

**Response 201:** Task created  
**Response 400:** Validation error  
**Response 404:** User not found

---

#### PUT /api/tasks/:id/status
Update only the task's status.

**Request Body:**
```json
{ "status": "completed" }
```
Valid values: `pending` | `in-progress` | `completed`

---

#### DELETE /api/tasks/:id
**Response 204:** Deleted  
**Response 404:** Not found

---

## 📊 HTTP Status Codes Used

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET / PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation failed |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate data (email) |
| 500 | Internal Server Error | Unhandled server crash |

---

## 🧪 Testing with curl

```bash
# Get all users
curl http://localhost:3000/api/users

# Get users filtered by role
curl http://localhost:3000/api/users?role=intern

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Kavya Singh","email":"kavya@decodelabs.tech","role":"intern"}'

# Create a task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Add JWT Auth","userId":2,"priority":"high"}'

# Update task status
curl -X PUT http://localhost:3000/api/tasks/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# Delete a user
curl -X DELETE http://localhost:3000/api/users/3

# Health check
curl http://localhost:3000/api/status
```

---

## 🧠 Key Concepts Demonstrated

| Concept | Where |
|---------|-------|
| RESTful routing (Resources = Nouns) | All routes |
| GET & POST endpoints | users.js, tasks.js |
| Data validation (Gatekeeper Rule) | middleware/validate.js |
| Correct HTTP status codes (201, 204, 400, 404, 409, 500) | All routes |
| JSON as data format (The Neurotransmitter) | All responses |
| Middleware pipeline | server.js |
| Error handling | server.js global handler |
| CORS (Bridging the Synaptic Gap) | middleware/cors.js |
| IPO Model (Input → Process → Output) | Every route handler |

---

*DecodeLabs | Greater Lucknow, India | decodelabs.tech@gmail.com*
