
import { Link } from "react-router-dom"
const Navbar=()=>{
    return(
        <>
        <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow">
            <h1 className="text-lg font-bold">Student Portal</h1>
             <div className="space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/students" className="hover:underline">Students</Link>
        <Link to="/add" className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-200">
          Add Student
        </Link>
      </div>
           
        </nav>
        
        </>
    )
}

export default Navbar