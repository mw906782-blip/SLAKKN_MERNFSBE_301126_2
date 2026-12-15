import { NavLink, Link } from "react-router-dom"

const Navbar = () => {
    const navStyle = ({ isActive }) =>
  `relative p-1 text-white
  after:content-['']
  after:absolute
  after:left-1/2
  after:-translate-x-1/2
  after:-bottom-1
  after:h-[4px]
  after:bg-[#8BEA20]
  after:transition-all
  after:duration-300
  ${
    isActive
      ? "after:w-full"
      : "after:w-0 hover:after:w-full"
  }`;


    
  return (<>
    <div className="flex justify-between items-center bg-black text-white p-2">
        <div className="pl-2">
            <h3>Logo</h3>
        </div>
        <div className="flex flex-row gap-2">
            <NavLink to="/" className={navStyle}>
                    Home
            </NavLink>
            <NavLink to="/Student" className={navStyle}>
                    Student
            </NavLink>
            <NavLink to="/Contact" className={navStyle}>
                    Contact
            </NavLink>
            <NavLink to="/About" className={navStyle}>
                    About
            </NavLink>
        </div>
    </div>
  </>)
}

export default Navbar