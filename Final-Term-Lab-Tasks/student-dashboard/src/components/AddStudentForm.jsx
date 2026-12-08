import { useContext, useEffect, useState } from 'react';
import { StudentContext } from '../context/StudentContext';

const emptyForm = { name: '', id: '', major: '', gpa: '', courses: '' };

function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (message === '') return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function validate() {
    const newErrors = {};
    const id = form.id.trim();
    const gpa = Number(form.gpa);

    if (form.name.trim() === '') {
      newErrors.name = 'Name is required';
    }

    if (id === '') {
      newErrors.id = 'Student ID is required';
    } else if (!/^\d{2}-\d{5}-\d$/.test(id)) {
      newErrors.id = 'ID must be numbers like 23-12345-1';
    } else if (students.some((student) => student.id === id)) {
      newErrors.id = 'This ID already exists';
    }

    if (form.major === '') {
      newErrors.major = 'Please select a major';
    }

    if (form.gpa === '' || isNaN(gpa) || gpa < 0 || gpa > 4) {
      newErrors.gpa = 'GPA must be between 0 and 4.0';
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const courses = form.courses
      .split(',')
      .map((course) => course.trim())
      .filter((course) => course !== '')
      .map((course) => ({ name: course, color: '#2563eb' }));

    addStudent({
      id: form.id.trim(),
      name: form.name.trim(),
      avatar: `https://api.dicebear.com/9.x/adventurer/png?seed=${form.id.trim()}`,
      gpa: Number(form.gpa),
      major: form.major,
      credits: 0,
      courses: courses,
    });

    setMessage(`${form.name.trim()} was added successfully!`);
    setForm(emptyForm);
  }

  return (
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h3>Add New Student</h3>

      {message && <p className="success">{message}</p>}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Full Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="id">Student ID</label>
          <input id="id" name="id" placeholder="23-12345-1" value={form.id} onChange={handleChange} />
          {errors.id && <p className="error">{errors.id}</p>}
        </div>

        <div className="field">
          <label htmlFor="major">Major</label>
          <select id="major" name="major" value={form.major} onChange={handleChange}>
            <option value="">Select major</option>
            <option>Software Engineering</option>
            <option>Computer Science</option>
            <option>Computer Engineering</option>
            <option>Information Systems</option>
          </select>
          {errors.major && <p className="error">{errors.major}</p>}
        </div>

        <div className="field">
          <label htmlFor="gpa">GPA</label>
          <input id="gpa" name="gpa" type="number" step="0.01" placeholder="3.50" value={form.gpa} onChange={handleChange} />
          {errors.gpa && <p className="error">{errors.gpa}</p>}
        </div>

        <div className="field full">
          <label htmlFor="courses">Courses (comma-separated)</label>
          <input
            id="courses"
            name="courses"
            placeholder="Advanced Web Tech, Computer Networks"
            value={form.courses}
            onChange={handleChange}
          />
        </div>
      </div>

      <button type="submit" className="submit-btn">Add Student</button>
    </form>
  );
}

export default AddStudentForm;