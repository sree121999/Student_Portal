import { useSelector, useDispatch } from "react-redux"
import { setStudents, deleteStudent } from "../redux/studentSlice"
import { useEffect } from "react"
import axios from "axios"
import { Link } from "react-router-dom"

const Students = () => {
  const students = useSelector(state => state.students)
  const dispatch = useDispatch()

  useEffect(() => {
    if (students.length === 0) {
      axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res => {
          dispatch(setStudents(res.data))
        })
        .catch(err => console.error(err))
    }
  }, [dispatch, students.length])

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold text-blue-600">Students List</h1>
        
      </div>

      {students.length > 0 ? (
        <ul className="space-y-3">
          {students.map(s => (
            <li
              key={s.id}
              className="p-4 bg-white rounded-xl shadow flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-gray-500">{s.email}</p>
                <p className="text-sm text-gray-500">{s.phone}</p>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/edit/${s.id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => dispatch(deleteStudent(s.id))}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No students found.</p>
      )}
    </div>
  )
}

export default Students
