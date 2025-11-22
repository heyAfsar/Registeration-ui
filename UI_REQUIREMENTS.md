# UI Engineer Prompt: NIT Jamshedpur Student Registration Frontend

## Project Overview
Build a modern, responsive frontend application for the NIT Jamshedpur Student Registration System. The application should integrate with the existing Node.js backend API and provide an intuitive interface for managing student registrations across multiple engineering streams.

## Backend API Details
- **Base URL**: `http://localhost:3000/api`
- **Documentation**: See `README.md` and `API_EXAMPLES.md` in the backend folder
- **Technology**: Node.js + Express + Supabase PostgreSQL
- **Status**: Fully functional with CRUD operations and filtering

## Required Features

### 1. Student Registration Form
- **Purpose**: Register new students in the system
- **Required Fields**:
  - Roll Number (format: YYYY[STREAM][XXX], e.g., 2021CS001)
  - First Name
  - Last Name
  - Email (preferably @nitjsr.ac.in)
  - Phone Number (10 digits)
  - Stream (dropdown with 8 options)
  - Year of Study (1-5)
- **Optional Fields**:
  - Date of Birth (date picker)
  - Gender (Male/Female/Other)
  - Address
  - City
  - State
  - Pincode (6 digits)
- **Features**:
  - Real-time client-side validation
  - Clear error messages for invalid inputs
  - Success/failure notifications
  - Form reset after successful submission
  - Loading states during submission

### 2. Student List/Directory View
- **Purpose**: Display all registered students
- **Features**:
  - Paginated table/grid view
  - Display key information: Roll Number, Name, Email, Stream, Year
  - Responsive design (mobile, tablet, desktop)
  - Loading skeleton/spinner
  - Empty state message when no students found
  - Items per page selector (10, 25, 50, 100)
  - Total student count display

### 3. Advanced Filtering & Search
- **Filter Options**:
  - Stream dropdown (All Streams, Computer Science, Mechanical, Electrical, Production, ECE, Metallurgical, Civil, Others)
  - Year of Study dropdown (All Years, 1, 2, 3, 4, 5)
  - Multi-filter combination support
- **Search Functionality**:
  - Global search bar
  - Search across: Name, Roll Number, Email
  - Real-time/debounced search
  - Clear search button
- **Filter UI**:
  - Clear all filters option
  - Active filter indicators
  - Filter count badge

### 4. Student Detail View
- **Purpose**: View complete information of a single student
- **Features**:
  - Modal/slide-out panel or dedicated page
  - Display all student information
  - Professional layout with sections
  - Close/back button
  - Can be accessed by clicking on a student in the list

### 5. Edit Student Information
- **Purpose**: Update existing student records
- **Features**:
  - Pre-populated form with current data
  - Same validation as registration form
  - Inline editing or separate edit modal/page
  - Confirmation before saving changes
  - Cancel option to discard changes
  - Success/error feedback

### 6. Delete Student Record
- **Purpose**: Remove student from the system
- **Features**:
  - Delete button/action (with appropriate icon)
  - Confirmation dialog before deletion
  - "Are you sure?" message with student details
  - Success notification after deletion
  - Error handling if deletion fails
  - Prevent accidental deletions

### 7. Dashboard/Statistics View
- **Purpose**: Overview of registration statistics
- **Features**:
  - Total students count (large, prominent)
  - Students by stream (chart/graph)
  - Students by year (chart/graph)
  - Visual representations (pie chart, bar chart, or cards)
  - Responsive design
  - Auto-refresh or refresh button

### 8. Navigation & Layout
- **Requirements**:
  - Clean, modern navigation menu/sidebar
  - Main sections: Dashboard, Register Student, Student List
  - Active route highlighting
  - Mobile-responsive hamburger menu
  - App logo/title: "NIT Jamshedpur Student Registration"
  - Breadcrumb navigation (optional but recommended)

### 9. Stream Management
- **Supported Streams**:
  1. Computer Science
  2. Mechanical
  3. Electrical
  4. Production
  5. Electronics and Communication (ECE)
  6. Metallurgical
  7. Civil
  8. Others
- **Display**: Color-coded badges/chips for different streams (optional but nice to have)

### 10. Error Handling & User Feedback
- **Requirements**:
  - Toast notifications for success/error messages
  - Loading states for all async operations
  - Network error handling
  - 404 error handling
  - User-friendly error messages
  - Retry mechanism for failed requests

### 11. Responsive Design
- **Requirements**:
  - Mobile-first approach
  - Breakpoints: Mobile (< 768px), Tablet (768px - 1024px), Desktop (> 1024px)
  - Touch-friendly buttons and controls
  - Readable font sizes on all devices
  - Proper spacing and layout adjustments

### 12. Performance & UX
- **Requirements**:
  - Fast page load times
  - Smooth transitions and animations
  - Debounced search input
  - Optimistic UI updates
  - Keyboard navigation support
  - Accessibility (ARIA labels, semantic HTML)
  - Loading indicators for all data fetching

## Technical Requirements

### Technology Stack (Recommended)
Choose one of the following:
- **React** + Vite/Next.js + TailwindCSS + shadcn/ui
- **Vue.js** + Nuxt + TailwindCSS
- **React** + Material-UI (MUI)
- **Angular** + Angular Material

### Required Libraries/Tools
- **HTTP Client**: Axios or Fetch API
- **State Management**: Context API, Redux, Zustand, or Pinia (for Vue)
- **Form Handling**: React Hook Form, Formik, or VeeValidate (for Vue)
- **Validation**: Yup or Zod
- **UI Components**: shadcn/ui, Material-UI, Ant Design, or Chakra UI
- **Charts** (for statistics): Chart.js, Recharts, or Apache ECharts
- **Notifications**: React-Toastify, Sonner, or similar
- **Icons**: Lucide React, Heroicons, or Material Icons
- **Date Picker**: React-DatePicker or similar

### API Integration
All API endpoints are documented in the backend `README.md`. Key endpoints:

```
POST   /api/students              - Create student
GET    /api/students              - Get all (with filters: ?stream=X&year_of_study=Y&search=Z&page=1&limit=10)
GET    /api/students/:id          - Get single student
PUT    /api/students/:id          - Update student
DELETE /api/students/:id          - Delete student
GET    /api/students/streams      - Get available streams
GET    /api/students/statistics   - Get statistics
```

### Environment Configuration
Create `.env` file:
```
VITE_API_BASE_URL=http://localhost:3000/api
# or for Next.js
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

### Code Quality
- TypeScript (highly recommended)
- ESLint + Prettier configuration
- Component-based architecture
- Reusable components
- Clean, maintainable code
- Proper error boundaries
- Comments for complex logic

## UI/UX Design Guidelines

### Color Scheme (Suggested)
- **Primary**: Blue (#0066CC or similar) - represents education/trust
- **Secondary**: Orange/Gold (#FF6B35 or similar) - represents energy
- **Success**: Green (#10B981)
- **Error**: Red (#EF4444)
- **Warning**: Yellow (#F59E0B)
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Headings**: Bold, clear hierarchy (H1, H2, H3)
- **Body**: Readable font size (16px minimum)
- **Font Family**: System fonts or Google Fonts (Inter, Roboto, or Poppins)

### Component Patterns
- **Cards**: Use cards for student information
- **Tables**: Striped rows, hover effects, sortable columns
- **Forms**: Clear labels, helpful placeholder text, inline validation
- **Buttons**: Clear CTAs, appropriate sizing, disabled states
- **Modals**: For confirmations, detail views, and forms

### Accessibility
- WCAG 2.1 AA compliance
- Proper contrast ratios
- Keyboard navigation
- Screen reader support
- Focus indicators

## Deliverables

1. **Source Code**
   - Complete frontend application
   - Organized folder structure
   - All components and pages

2. **Documentation**
   - README.md with setup instructions
   - Environment variables documentation
   - Component documentation (if complex)
   - API integration guide

3. **Configuration Files**
   - package.json with all dependencies
   - Environment variable templates
   - Build configuration

4. **Testing** (Optional but recommended)
   - Unit tests for critical components
   - Integration tests for API calls
   - E2E tests for main user flows

## Development Workflow

1. **Setup**
   - Initialize project with chosen framework
   - Install required dependencies
   - Set up ESLint and Prettier
   - Configure environment variables

2. **Phase 1: Core Features**
   - Create basic layout and navigation
   - Implement student registration form
   - Implement student list view
   - Test API integration

3. **Phase 2: Advanced Features**
   - Add filtering and search
   - Implement edit functionality
   - Implement delete with confirmation
   - Add student detail view

4. **Phase 3: Polish**
   - Add dashboard/statistics
   - Implement error handling
   - Add loading states
   - Responsive design testing
   - Performance optimization

5. **Phase 4: Final Testing**
   - Cross-browser testing
   - Mobile device testing
   - Accessibility testing
   - Bug fixes

## Success Criteria

- ✅ All CRUD operations working seamlessly
- ✅ Filters and search functioning correctly
- ✅ Responsive design on all devices
- ✅ Proper error handling and user feedback
- ✅ Fast, smooth user experience
- ✅ Clean, maintainable code
- ✅ Successful integration with backend API
- ✅ Professional, polished UI

## Getting Started

1. Review the backend API documentation in `README.md`
2. Test all API endpoints using the examples in `API_EXAMPLES.md`
3. Set up your frontend development environment
4. Start with the registration form and student list
5. Iterate and add features progressively

## Questions to Consider

- Should we add bulk upload (CSV import)?
- Do we need export functionality (download as CSV/PDF)?
- Should we add user authentication/authorization?
- Do we need print-friendly views?
- Should we add advanced sorting options?
- Do we need data caching for performance?

## Timeline Estimate
- **Basic UI (Phase 1-2)**: 2-3 days
- **Advanced Features (Phase 3)**: 1-2 days
- **Testing & Polish (Phase 4)**: 1 day
- **Total**: 4-6 days for a complete, polished application

## Contact & Support
For backend API questions or issues, refer to the backend documentation or contact the backend team.

---

**Good luck building an amazing student registration interface for NIT Jamshedpur! 🚀**
