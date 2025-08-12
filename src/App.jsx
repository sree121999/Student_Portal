import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Navbar from "./components/Navbar"
import Students from "./pages/Students"
import AddStudent from "./pages/AddStudent"
import Editstudent from "./pages/EditStudent"

import NotFound from "./pages/NotFound"

const App=()=>{
  return(
    <>
     
    <Navbar/>
   

    <Routes>
      <Route path="/" element={<Home/>}></Route>
       <Route path="/students" element={<Students/>}></Route>
        <Route path="/Add" element={<AddStudent/>}></Route>
        <Route path="/edit/:id" element={<Editstudent/>}></Route>
        <Route path="*" element={<NotFound/>}></Route>


    </Routes>

    </>
  )
}

export default App