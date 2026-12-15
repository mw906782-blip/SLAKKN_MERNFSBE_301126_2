import { Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import Student from "./Pages/Student"
import Contact from "./Pages/Contact"
import About from "./Pages/About"
import Navbar from "./components/Navbar"

const App = () => {
  return (
    <>
  <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Student" element={<Student/>}/>
      <Route path="/Contact" element={<Contact/>}/>
      <Route path="/About" element={<About/>}/>
    </Routes>
    </>
  )
}

export default App