
import { useState } from "react"

const App = () => {

  const [numbers, setNumbers] = useState([10, 20, 30, 40, 50])

  const [newNumber, setNewNumber] = useState("")
  const [oldNumber, setOldNumber] = useState("")
  const [updatedNumber, setUpdatedNumber] = useState("")

  const [message, setMessage] = useState("")

  const addNumber = () => {

    if (newNumber === "") {
      setMessage("Please enter a number")
      return
    }

    setNumbers([...numbers, Number(newNumber)])
    setNewNumber("")
    setMessage("Number added successfully")
  }

  const increaseNumbers = () => {

    const result = numbers.map((num) => num + 10)

    setNumbers(result)
    setMessage("All numbers increased by 10")
  }

  const updateNumber = () => {

    if (oldNumber === "" || updatedNumber === "") {
      setMessage("Please enter both numbers")
      return
    }

    const result = numbers.map((num) =>
      num === Number(oldNumber)
        ? Number(updatedNumber)
        : num
    )

    setNumbers(result)
    setMessage("Number updated successfully")
    setOldNumber("")
    setUpdatedNumber("")
  }

  const deleteEvenNumbers = () => {

    const result = numbers.filter((num) => num % 2 !== 0)

    setNumbers(result)
    setMessage("All even numbers deleted")
  }

  const total = numbers.reduce((sum, num) => sum + num, 0)

  const resetNumbers = () => {

    setNumbers([10, 20, 30, 40, 50])
    setMessage("Numbers reset successfully")
  }

  return (
    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        Number Management
      </h1>

      
      
       <h2 className="text-xl font-semibold mb-3">
     Numbers:

    {numbers.map((num, index) => (
     <span key={index} className="mr-3">
       {num}
      </span>
    ))}
  </h2>

      
      <div className="mb-5">
        <input
          type="number"
          placeholder="Enter a number"
          value={newNumber}
          onChange={(e) => setNewNumber(e.target.value)}
          className="border p-2 mr-2"
        />

        <button onClick={addNumber} className="bg-blue-500 text-white p-2">
          Add Number
        </button>
      </div>

      
      <button
        onClick={increaseNumbers}
        className="bg-green-500 text-white p-2 mr-2"
      >
        Increase All by 10
      </button>


      <div className="my-5">

        <input
          type="number"
          placeholder="Old number"
          value={oldNumber}
          onChange={(e) => setOldNumber(e.target.value)}
          className="border p-2 mr-2"
        />

        <input
          type="number"
          placeholder="New number"
          value={updatedNumber}
          onChange={(e) => setUpdatedNumber(e.target.value)}
          className="border p-2 mr-2"
        />

        <button
          onClick={updateNumber}
          className="bg-yellow-500 p-2"
        >
          Update Number
        </button>

      </div>


      <button
        onClick={deleteEvenNumbers}
        className="bg-red-500 text-white p-2 mr-2"
      >
        Delete Even Numbers
      </button>


      <h2 className="text-xl font-bold my-5">
        Total Sum: {total}
      </h2>

      <button
        onClick={resetNumbers}
        className="bg-gray-700 text-white p-2"
      >
        Reset Numbers
      </button>

      <p className="mt-5 text-blue-600">
        {message}
      </p>

    </div>
  )
}

export default App
