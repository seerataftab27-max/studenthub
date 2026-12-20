
import { useEffect, useState } from 'react'
import './App.css'

const initialStudents = [
  {
    id: 1,
    name: 'Ayesha Khan',
    email: 'ayesha@gmail.com',
    course: 'BS CS',
    semester: '5th',
    status: 'Active'
  },
  {
    id: 2,
    name: 'Ali Raza',
    email: 'ali@gmail.com',
    course: 'BS SE',
    semester: '4th',
    status: 'Active'
  },
  {
    id: 3,
    name: 'Sara Ahmed',
    email: 'sara@gmail.com',
    course: 'BS IT',
    semester: '3rd',
    status: 'Inactive'
  },
  {
    id: 4,
    name: 'Usman Malik',
    email: 'usman@gmail.com',
    course: 'BS CS',
    semester: '6th',
    status: 'Active'
  }
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem('studenthub_students')
      return savedStudents ? JSON.parse(savedStudents) : initialStudents
    } catch {
      return initialStudents
    }
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
    semester: '',
    status: 'Active'
  })

  const [editingId, setEditingId] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [courseFilter, setCourseFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [message, setMessage] = useState('')

  useEffect(() => {
    localStorage.setItem('studenthub_students', JSON.stringify(students))
  }, [students])

  const totalStudents = students.length
  const activeStudents = students.filter(
    student => student.status === 'Active'
  ).length
  const inactiveStudents = students.filter(
    student => student.status === 'Inactive'
  ).length

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCourse =
      courseFilter === 'All' || student.course === courseFilter

    const matchesStatus =
      statusFilter === 'All' || student.status === statusFilter

    return matchesSearch && matchesCourse && matchesStatus
  })

  function handlePageChange(page) {
    setActivePage(page)
    setMessage('')
    setSearchTerm('')
    setCourseFilter('All')
    setStatusFilter('All')

    if (page !== 'Add Student') {
      resetForm()
    }
  }

  function resetForm() {
    setFormData({
      name: '',
      email: '',
      course: '',
      semester: '',
      status: 'Active'
    })
    setEditingId(null)
  }

  function handleInputChange(event) {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (editingId !== null) {
      setStudents(previous =>
        previous.map(student =>
          student.id === editingId
            ? { ...formData, id: editingId }
            : student
        )
      )
      setMessage('Student updated successfully!')
    } else {
      const newStudent = {
        ...formData,
        id: Date.now()
      }

      setStudents(previous => [...previous, newStudent])
      setMessage('Student added successfully!')
    }

    resetForm()
    setActivePage('All Students')
  }

  function handleEdit(student) {
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
      semester: student.semester,
      status: student.status
    })

    setEditingId(student.id)
    setMessage('')
    setActivePage('Add Student')
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (confirmed) {
      setStudents(previous =>
        previous.filter(student => student.id !== id)
      )
      setMessage('Student deleted successfully!')
    }
  }

  function renderStudentTable(data) {
    return (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Semester</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>

                  <td>
                    <div className="student-name">
                      <div className="table-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      {student.name}
                    </div>
                  </td>

                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.semester}</td>

                  <td>
                    <span
                      className={
                        student.status === 'Active'
                          ? 'status-badge active-status'
                          : 'status-badge inactive-status'
                      }
                    >
                      {student.status}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-button"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="empty-message">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          <span className="logo-icon">🎓</span>
          StudentHub
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-nav">

          <button
            className={activePage === 'Dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => handlePageChange('Dashboard')}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={activePage === 'Add Student' ? 'nav-item active' : 'nav-item'}
            onClick={() => handlePageChange('Add Student')}
          >
            <span>＋</span> Add Student
          </button>

          <button
            className={activePage === 'All Students' ? 'nav-item active' : 'nav-item'}
            onClick={() => handlePageChange('All Students')}
          >
            <span>♟</span> All Students
          </button>

          <button
            className={activePage === 'About' ? 'nav-item active' : 'nav-item'}
            onClick={() => handlePageChange('About')}
          >
            <span>ⓘ</span> About
          </button>

          <button
            className={activePage === 'Contact' ? 'nav-item active' : 'nav-item'}
            onClick={() => handlePageChange('Contact')}
          >
            <span>✉</span> Contact
          </button>

        </nav>

        <div className="sidebar-bottom">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Admin</strong>
            <small>Online</small>
          </div>
        </div>

      </aside>

      {/* Main Area */}
      <main className="main-content">

        <header className="topbar">

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={event => {
                setSearchTerm(event.target.value)
                if (activePage === 'Dashboard') {
                  setActivePage('All Students')
                }
              }}
            />
          </div>

          <div className="topbar-right">
            <span className="notification">♧</span>
            <div className="top-avatar">A</div>
          </div>

        </header>

        {/* Dashboard */}
        {activePage === 'Dashboard' && (

          <>
            <section className="hero-section">

              <div>
                <p className="hero-label">WELCOME TO STUDENTHUB</p>
                <h1>Manage Students<br />with Ease!</h1>
                <p>Organize and manage student records in one place.</p>

                <button
                  className="primary-button"
                  onClick={() => handlePageChange('Add Student')}
                >
                  + Add Student
                </button>
              </div>

              <div className="hero-illustration">🎓</div>

            </section>

            <section className="stats-section">

              <div className="stat-card purple-stat">
                <div className="stat-icon">♟</div>
                <h2>{totalStudents}</h2>
                <p>Total Students</p>
              </div>

              <div className="stat-card green-stat">
                <div className="stat-icon">✓</div>
                <h2>{activeStudents}</h2>
                <p>Active Students</p>
              </div>

              <div className="stat-card red-stat">
                <div className="stat-icon">⊘</div>
                <h2>{inactiveStudents}</h2>
                <p>Inactive Students</p>
              </div>

            </section>

            <section className="content-section">

              <div className="section-heading">
                <div>
                  <h2>All Students</h2>
                  <p>Overview of registered students.</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => handlePageChange('Add Student')}
                >
                  + Add Student
                </button>
              </div>

              {renderStudentTable(students.slice(0, 5))}

              <button
                className="text-button"
                onClick={() => handlePageChange('All Students')}
              >
                View All Students →
              </button>

            </section>
          </>

        )}

        {/* Add Student / Edit Student */}
        {activePage === 'Add Student' && (

          <section className="content-section">

            <div className="section-heading">
              <div>
                <h2>{editingId !== null ? 'Edit Student' : 'Add New Student'}</h2>
                <p>Enter student information below.</p>
              </div>
            </div>

            <form className="student-form" onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Student Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Course</label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Course</option>
                  <option value="BS CS">BS CS</option>
                  <option value="BS SE">BS SE</option>
                  <option value="BS IT">BS IT</option>
                  <option value="BS AI">BS AI</option>
                  <option value="BS DS">BS DS</option>
                </select>
              </div>

              <div className="form-group">
                <label>Semester</label>
                <select
                  name="semester"
                  value={formData.semester}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Semester</option>
                  <option value="1st">1st Semester</option>
                  <option value="2nd">2nd Semester</option>
                  <option value="3rd">3rd Semester</option>
                  <option value="4th">4th Semester</option>
                  <option value="5th">5th Semester</option>
                  <option value="6th">6th Semester</option>
                  <option value="7th">7th Semester</option>
                  <option value="8th">8th Semester</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="form-actions full-width">

                <button type="submit" className="primary-button">
                  {editingId !== null ? 'Update Student' : 'Save Student'}
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {
                    resetForm()
                    setActivePage('All Students')
                  }}
                >
                  Cancel
                </button>

              </div>

            </form>

          </section>

        )}

        {/* All Students */}
        {activePage === 'All Students' && (

          <section className="content-section">

            <div className="section-heading">
              <div>
                <h2>All Students</h2>
                <p>View, search, edit and delete student records.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => handlePageChange('Add Student')}
              >
                + Add Student
              </button>
            </div>

            {message && <div className="success-message">{message}</div>}

            <div className="filter-row">

              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
              />

              <select
                value={courseFilter}
                onChange={event => setCourseFilter(event.target.value)}
              >
                <option value="All">All Courses</option>
                <option value="BS CS">BS CS</option>
                <option value="BS SE">BS SE</option>
                <option value="BS IT">BS IT</option>
                <option value="BS AI">BS AI</option>
                <option value="BS DS">BS DS</option>
              </select>

              <select
                value={statusFilter}
                onChange={event => setStatusFilter(event.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

            <p className="result-count">
              Showing {filteredStudents.length} of {totalStudents} students
            </p>

            {renderStudentTable(filteredStudents)}

          </section>

        )}

        {/* About */}
        {activePage === 'About' && (

          <section className="content-section">

            <div className="about-card">
              <div className="about-icon">🎓</div>

              <h1>About StudentHub</h1>

              <p>
                StudentHub is a student management system developed
                to make student record management simple and organized.
              </p>

              <h3>Our Purpose</h3>

              <p>
                This application helps administrators manage student
                information, including names, email addresses, courses,
                semesters and enrollment status.
              </p>

              <h3>Key Features</h3>

              <ul>
                <li>Student registration and record management</li>
                <li>Update and delete student information</li>
                <li>Search and filter student records</li>
                <li>Dashboard with student statistics</li>
              </ul>

              <div className="about-footer">
                StudentHub — Making student management easier.
              </div>

            </div>

          </section>

        )}

        {/* Contact */}
        {activePage === 'Contact' && (

          <section className="content-section">

            <div className="section-heading">
              <div>
                <h2>Contact Us</h2>
                <p>We would love to hear from you.</p>
              </div>
            </div>

            <div className="contact-grid">

              <div className="contact-info-card">
                <div className="contact-icon">✉</div>
                <h3>Email</h3>
                <p>studenthub@example.com</p>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon">☎</div>
                <h3>Phone</h3>
                <p>+92 300 1234567</p>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon">📍</div>
                <h3>Location</h3>
                <p>Pakistan</p>
              </div>

            </div>

            <form
              className="student-form contact-form"
              onSubmit={event => {
                event.preventDefault()
                window.alert('Thank you! Your message has been received in this demo.')
                event.currentTarget.reset()
              }}
            >

              <h3 className="full-width">Send Us a Message</h3>

              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>

              <div className="form-group">
                <label>Your Email</label>
                <input type="email" placeholder="Enter your email" required />
              </div>

              <div className="form-group full-width">
                <label>Subject</label>
                <input type="text" placeholder="Enter subject" required />
              </div>

              <div className="form-group full-width">
                <label>Message</label>
                <textarea placeholder="Write your message..." rows="5" required />
              </div>

              <div className="form-actions full-width">
                <button type="submit" className="primary-button">
                  Send Message
                </button>
              </div>

            </form>

          </section>

        )}

        <footer className="footer">
          © 2026 StudentHub. All rights reserved.
        </footer>

      </main>
    </div>
  )
}

export default App
