import Child from "./components/Child"
const App = () => {
  return (
    <>
    <div className="flex flex-col justify-center items-center gap-10">
        <h1>Student Portal</h1>
        <div className="flex flex-col gap-10">
          <Child title="Student Details">
            <p>Name: Mahesh</p>
            <p>Course: MERN Stack Development</p>
          </Child>
          <Child title="Class Timing">
            <p>12 PM to 2 PM</p>
          </Child>
        </div>
    </div>
    </>
  )
}

export default App