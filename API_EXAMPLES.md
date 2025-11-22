# API Testing Examples

## Using cURL

### 1. Create a Student
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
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
  }'
```

### 2. Get All Students
```bash
curl http://localhost:3000/api/students
```

### 3. Filter by Stream
```bash
curl "http://localhost:3000/api/students?stream=Computer%20Science"
```

### 4. Filter by Year and Stream
```bash
curl "http://localhost:3000/api/students?stream=Mechanical&year_of_study=2"
```

### 5. Search Students
```bash
curl "http://localhost:3000/api/students?search=rahul"
```

### 6. Get Student by ID
```bash
curl http://localhost:3000/api/students/YOUR_STUDENT_ID
```

### 7. Update Student
```bash
curl -X PUT http://localhost:3000/api/students/YOUR_STUDENT_ID \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newemail@nitjsr.ac.in",
    "year_of_study": 4
  }'
```

### 8. Delete Student
```bash
curl -X DELETE http://localhost:3000/api/students/YOUR_STUDENT_ID
```

### 9. Get Available Streams
```bash
curl http://localhost:3000/api/students/streams
```

### 10. Get Statistics
```bash
curl http://localhost:3000/api/students/statistics
```

## Sample Test Data

### Computer Science Student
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

### Mechanical Student
```json
{
  "roll_number": "2021ME001",
  "first_name": "Priya",
  "last_name": "Sharma",
  "email": "priya.sharma@nitjsr.ac.in",
  "phone": "9876543211",
  "stream": "Mechanical",
  "year_of_study": 2,
  "date_of_birth": "2003-07-20",
  "gender": "Female",
  "address": "456 Park Avenue",
  "city": "Jamshedpur",
  "state": "Jharkhand",
  "pincode": "831002"
}
```

### Electrical Student
```json
{
  "roll_number": "2022EE001",
  "first_name": "Amit",
  "last_name": "Patel",
  "email": "amit.patel@nitjsr.ac.in",
  "phone": "9876543212",
  "stream": "Electrical",
  "year_of_study": 2,
  "date_of_birth": "2004-03-10",
  "gender": "Male",
  "address": "789 College Road",
  "city": "Jamshedpur",
  "state": "Jharkhand",
  "pincode": "831003"
}
```

### ECE Student
```json
{
  "roll_number": "2020ECE001",
  "first_name": "Sneha",
  "last_name": "Singh",
  "email": "sneha.singh@nitjsr.ac.in",
  "phone": "9876543213",
  "stream": "Electronics and Communication",
  "year_of_study": 4,
  "date_of_birth": "2002-11-25",
  "gender": "Female",
  "address": "321 Hostel Block A",
  "city": "Jamshedpur",
  "state": "Jharkhand",
  "pincode": "831004"
}
```

### Metallurgical Student
```json
{
  "roll_number": "2021MET001",
  "first_name": "Vikram",
  "last_name": "Reddy",
  "email": "vikram.reddy@nitjsr.ac.in",
  "phone": "9876543214",
  "stream": "Metallurgical",
  "year_of_study": 3,
  "date_of_birth": "2003-01-15",
  "gender": "Male",
  "address": "654 Sakchi Area",
  "city": "Jamshedpur",
  "state": "Jharkhand",
  "pincode": "831005"
}
```
