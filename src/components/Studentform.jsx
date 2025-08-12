import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addStudent, updateStudent } from "../redux/studentSlice"
import { useNavigate, useParams } from "react-router-dom"

const StudentForm = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const student = useSelector(state => state.students.find(s => s.id === parseInt(id)))

  const [form, setForm] = useState({ name: "", email: "", phone: "" })

  useEffect(() => {
    if (student) setForm(student)
  }, [student])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    if (!form.name || !form.email) return alert("Name and Email required")
    if (!/\S+@\S+\.\S+/.test(form.email)) return alert("Invalid email")

    if (student) {
      dispatch(updateStudent(form))
    } else {
      dispatch(addStudent({ ...form, id: Date.now() }))
    }
    navigate("/students")
  }

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">
        {student ? "Edit Student" : "Add Student"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {student ? "Update" : "Add"} Student
        </button>
      </form>
    </div>
  )
}

export default StudentForm
