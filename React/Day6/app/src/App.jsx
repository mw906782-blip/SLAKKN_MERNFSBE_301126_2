import { useState } from "react"


const App = () => {
  const [count, setCount] = useState(0)

  const handleadd = () => {
    setCount(prev => prev + 1)
  }
  const handlered = () =>{
    setCount(p => p - 1)
  }
  const handleDelete = () => {
    setCount(0)
  }
  return (
    <>
    <div className="parent">
      <div className="div">
      <h2>{count}</h2>
    </div>
  
    <div className="Button">
      <button onClick={handleadd}>Add</button>
      <button onClick={handlered}>Reduce</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
    </div>
    </>
  )
}

export default App