-- NIT Jamshedpur Student Registration Database Schema

-- Create the students table
CREATE TABLE IF NOT EXISTS students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  roll_number VARCHAR(20) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(15),
  stream VARCHAR(50) NOT NULL CHECK (stream IN (
    'Computer Science',
    'Mechanical',
    'Electrical',
    'Production',
    'Electronics and Communication',
    'Metallurgical',
    'Civil',
    'Others'
  )),
  year_of_study INTEGER CHECK (year_of_study >= 1 AND year_of_study <= 5),
  date_of_birth DATE,
  gender VARCHAR(20) CHECK (gender IN ('Male', 'Female', 'Other')),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(10),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create an index on stream for faster filtering
CREATE INDEX idx_students_stream ON students(stream);

-- Create an index on roll_number for faster lookups
CREATE INDEX idx_students_roll_number ON students(roll_number);

-- Create an index on year_of_study
CREATE INDEX idx_students_year ON students(year_of_study);

-- Create a trigger to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_students_updated_at
  BEFORE UPDATE ON students
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample data (optional)
-- INSERT INTO students (roll_number, first_name, last_name, email, phone, stream, year_of_study, date_of_birth, gender, address, city, state, pincode)
-- VALUES 
--   ('2021CS001', 'Rahul', 'Kumar', 'rahul.kumar@nitjsr.ac.in', '9876543210', 'Computer Science', 3, '2003-05-15', 'Male', '123 Main Street', 'Jamshedpur', 'Jharkhand', '831001'),
--   ('2021ME001', 'Priya', 'Sharma', 'priya.sharma@nitjsr.ac.in', '9876543211', 'Mechanical', 3, '2003-07-20', 'Female', '456 Park Avenue', 'Jamshedpur', 'Jharkhand', '831002');
