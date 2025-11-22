const supabase = require('../config/database');

class StudentController {
  // Create a new student
  async createStudent(req, res) {
    try {
      const studentData = req.body;

      const { data, error } = await supabase
        .from('students')
        .insert([studentData])
        .select();

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          return res.status(409).json({
            success: false,
            message: 'Student with this roll number or email already exists',
            error: error.message
          });
        }
        throw error;
      }

      res.status(201).json({
        success: true,
        message: 'Student registered successfully',
        data: data[0]
      });
    } catch (error) {
      console.error('Error creating student:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to register student',
        error: error.message
      });
    }
  }

  // Get all students with optional filters
  async getAllStudents(req, res) {
    try {
      const { stream, year_of_study, page = 1, limit = 10, search } = req.query;
      const offset = (page - 1) * limit;

      let query = supabase
        .from('students')
        .select('*', { count: 'exact' });

      // Apply filters
      if (stream) {
        query = query.eq('stream', stream);
      }

      if (year_of_study) {
        query = query.eq('year_of_study', parseInt(year_of_study));
      }

      // Search by name, roll number, or email
      if (search) {
        query = query.or(
          `first_name.ilike.%${search}%,last_name.ilike.%${search}%,roll_number.ilike.%${search}%,email.ilike.%${search}%`
        );
      }

      // Add pagination
      query = query
        .range(offset, offset + parseInt(limit) - 1)
        .order('created_at', { ascending: false });

      const { data, error, count } = await query;

      if (error) throw error;

      res.status(200).json({
        success: true,
        data: data,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(count / limit)
        }
      });
    } catch (error) {
      console.error('Error fetching students:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch students',
        error: error.message
      });
    }
  }

  // Get a single student by ID
  async getStudentById(req, res) {
    try {
      const { id } = req.params;

      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          return res.status(404).json({
            success: false,
            message: 'Student not found'
          });
        }
        throw error;
      }

      res.status(200).json({
        success: true,
        data: data
      });
    } catch (error) {
      console.error('Error fetching student:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch student',
        error: error.message
      });
    }
  }

  // Update a student
  async updateStudent(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const { data, error } = await supabase
        .from('students')
        .update(updateData)
        .eq('id', id)
        .select();

      if (error) {
        if (error.code === '23505') {
          return res.status(409).json({
            success: false,
            message: 'Roll number or email already exists',
            error: error.message
          });
        }
        throw error;
      }

      if (!data || data.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Student not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Student updated successfully',
        data: data[0]
      });
    } catch (error) {
      console.error('Error updating student:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update student',
        error: error.message
      });
    }
  }

  // Delete a student
  async deleteStudent(req, res) {
    try {
      const { id } = req.params;

      const { data, error } = await supabase
        .from('students')
        .delete()
        .eq('id', id)
        .select();

      if (error) throw error;

      if (!data || data.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Student not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Student deleted successfully',
        data: data[0]
      });
    } catch (error) {
      console.error('Error deleting student:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete student',
        error: error.message
      });
    }
  }

  // Get available streams
  async getStreams(req, res) {
    try {
      const streams = [
        'Computer Science',
        'Mechanical',
        'Electrical',
        'Production',
        'Electronics and Communication',
        'Metallurgical',
        'Civil',
        'Others'
      ];

      res.status(200).json({
        success: true,
        data: streams
      });
    } catch (error) {
      console.error('Error fetching streams:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch streams',
        error: error.message
      });
    }
  }

  // Get statistics
  async getStatistics(req, res) {
    try {
      // Total students
      const { count: totalStudents } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true });

      // Students by stream
      const { data: streamData } = await supabase
        .from('students')
        .select('stream');

      const streamCounts = streamData.reduce((acc, student) => {
        acc[student.stream] = (acc[student.stream] || 0) + 1;
        return acc;
      }, {});

      // Students by year
      const { data: yearData } = await supabase
        .from('students')
        .select('year_of_study');

      const yearCounts = yearData.reduce((acc, student) => {
        acc[student.year_of_study] = (acc[student.year_of_study] || 0) + 1;
        return acc;
      }, {});

      res.status(200).json({
        success: true,
        data: {
          totalStudents,
          byStream: streamCounts,
          byYear: yearCounts
        }
      });
    } catch (error) {
      console.error('Error fetching statistics:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch statistics',
        error: error.message
      });
    }
  }
}

module.exports = new StudentController();
