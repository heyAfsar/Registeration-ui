# NIT Jamshedpur Student Registration Backend

A comprehensive Node.js backend application for managing student registrations at NIT Jamshedpur across multiple streams.

## Features

- ✅ Complete CRUD operations for student management
- ✅ Support for multiple streams (CS, Mechanical, Electrical, Production, ECE, Metallurgical, Civil, Others)
- ✅ Advanced filtering by stream, year, and search
- ✅ Input validation using Joi
- ✅ PostgreSQL database via Supabase
- ✅ RESTful API design
- ✅ Pagination support
- ✅ Statistics and analytics endpoints
- ✅ Error handling and logging

## Supported Streams

- Computer Science
- Mechanical
- Electrical
- Production
- Electronics and Communication (ECE)
- Metallurgical
- Civil
- Others

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Supabase account
- PostgreSQL database (via Supabase)

## Installation

1. **Clone the repository or navigate to the project directory**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Supabase credentials:
   ```env
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   PORT=3000
   NODE_ENV=development
   ```

4. **Set up the database**
   
   - Log in to your Supabase dashboard
   - Go to the SQL Editor
   - Copy and paste the contents of `database/schema.sql`
   - Run the SQL script to create the `students` table and indexes

5. **Start the server**
   
   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

The server will start on `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Create Student
**POST** `/api/students`

**Request Body:**
```json
{
  "roll_number": "2021CS001",
  "first_name": "Rahul",
  "last_name": "Kumar",
  "email": "rahul.kumar@nitjsr.ac.in",
  "phone": "9876543210",
  "stream": "Computer Science",
  "year_of_study": 3,
  "date_of_birth": "2003-05-15",
  "gender": "Male",
  "address": "123 Main Street",
  "city": "Jamshedpur",
  "state": "Jharkhand",
  "pincode": "831001"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Student registered successfully",
  "data": { /* student object */ }
}
```

### 2. Get All Students (with filters)
**GET** `/api/students`

**Query Parameters:**
- `stream` - Filter by stream (e.g., "Computer Science")
- `year_of_study` - Filter by year (1-5)
- `search` - Search in name, roll number, or email
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

**Examples:**
```
GET /api/students?stream=Computer Science
GET /api/students?year_of_study=3
GET /api/students?search=rahul
GET /api/students?stream=Mechanical&year_of_study=2&page=1&limit=20
```

**Response:**
```json
{
  "success": true,
  "data": [ /* array of students */ ],
  "pagination": {
    "total": 50,
    "page": 1,
    "limit": 10,
    "totalPages": 5
  }
}
```

### 3. Get Student by ID
**GET** `/api/students/:id`

**Response:**
```json
{
  "success": true,
  "data": { /* student object */ }
}
```

### 4. Update Student
**PUT** `/api/students/:id`

**Request Body:** (all fields optional)
```json
{
  "email": "newemail@nitjsr.ac.in",
  "phone": "9876543211",
  "year_of_study": 4
}
```

**Response:**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": { /* updated student object */ }
}
```

### 5. Delete Student
**DELETE** `/api/students/:id`

**Response:**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": { /* deleted student object */ }
}
```

### 6. Get Available Streams
**GET** `/api/students/streams`

**Response:**
```json
{
  "success": true,
  "data": [
    "Computer Science",
    "Mechanical",
    "Electrical",
    "Production",
    "Electronics and Communication",
    "Metallurgical",
    "Civil",
    "Others"
  ]
}
```

### 7. Get Statistics
**GET** `/api/students/statistics`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalStudents": 150,
    "byStream": {
      "Computer Science": 45,
      "Mechanical": 30,
      "Electrical": 25
    },
    "byYear": {
      "1": 40,
      "2": 35,
      "3": 30,
      "4": 25,
      "5": 20
    }
  }
}
```

### 8. Health Check
**GET** `/health`

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2025-11-22T10:30:00.000Z"
}
```

## Validation Rules

### Required Fields
- `roll_number` - Format: YYYY[STREAM][XXX] (e.g., 2021CS001)
- `first_name` - 2-100 characters
- `last_name` - 2-100 characters
- `email` - Valid email format
- `stream` - Must be one of the supported streams
- `year_of_study` - Integer between 1-5

### Optional Fields
- `phone` - 10 digits
- `date_of_birth` - Valid date, not in future
- `gender` - Male, Female, or Other
- `address` - Max 500 characters
- `city` - Max 100 characters
- `state` - Max 100 characters
- `pincode` - 6 digits

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error message",
  "errors": [ /* validation errors if applicable */ ]
}
```

**HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `409` - Conflict (duplicate roll number/email)
- `500` - Internal Server Error

## Database Schema

The `students` table includes:
- Unique UUID primary key
- Unique constraints on `roll_number` and `email`
- Indexed fields for better query performance
- Automatic timestamp tracking
- Check constraints for data validation

## Development

### Project Structure
```
├── config/
│   └── database.js           # Supabase configuration
├── controllers/
│   └── studentController.js  # Business logic
├── middleware/
│   ├── errorHandler.js       # Global error handling
│   └── validationMiddleware.js # Input validation
├── routes/
│   └── studentRoutes.js      # API routes
├── validators/
│   └── studentValidator.js   # Joi validation schemas
├── database/
│   └── schema.sql            # Database schema
├── .env.example              # Environment variables template
├── .gitignore               
├── package.json             
├── server.js                 # Application entry point
└── README.md
```

### Running in Development Mode
```bash
npm run dev
```

This uses nodemon for auto-reloading on file changes.

## Testing the API

You can test the API using:

1. **cURL**
   ```bash
   curl -X POST http://localhost:3000/api/students \
     -H "Content-Type: application/json" \
     -d '{
       "roll_number": "2021CS001",
       "first_name": "Rahul",
       "last_name": "Kumar",
       "email": "rahul.kumar@nitjsr.ac.in",
       "stream": "Computer Science",
       "year_of_study": 3
     }'
   ```

2. **Postman** - Import the endpoints and test interactively

3. **Thunder Client** (VS Code extension) - Test within your editor

## Deployment

For production deployment:

1. Set `NODE_ENV=production` in your environment
2. Use a process manager like PM2
3. Set up proper logging
4. Configure CORS for your frontend domain
5. Enable HTTPS
6. Set up database backups

## Support

For issues or questions, please contact the development team.

## License

ISC

---

**Developed for NIT Jamshedpur Student Registration System**
