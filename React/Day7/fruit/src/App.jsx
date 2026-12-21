
import { useState } from "react"

const App = () => {

  const [fruit, setFruit] = useState([
    "Apple",
    "Mango",
    "Banana"
  ])

  const [newFruit, setNewFruit] = useState("")

  // Add Fruit
  const addFruit = () => {

    if (newFruit.trim() === "") {
      alert("Please enter a fruit name")
      return
    }

    setFruit([...fruit, newFruit])
    setNewFruit("")
  }

  // Update Fruit
  const updateFruit = (index) => {

    const updateName = prompt("Enter New Fruit Name:")

    if (updateName !== null && updateName.trim() !== "") {

      const updatedFruit = fruit.map((fruit, i) =>
        i === index ? updateName : fruit
      )

      setFruit(updatedFruit)
    }
  }

  // Delete Fruit
  const deleteFruit = (index) => {

    const filteredFruit = fruit.filter(
      (fruit, i) => i !== index
    )

    setFruit(filteredFruit)
  }

  return (
    <>
      <div>

        <input
          type="text"
          placeholder="Enter Fruit Name"
          value={newFruit}
          onChange={(e) => setNewFruit(e.target.value)}
        />

        <button onClick={addFruit}>
          Add Fruit
        </button>

        <h2>Total Fruits: {fruit.length}</h2>

        {fruit.map((fruit, index) => (
          <div key={index}>

            <span>{fruit}</span>

            <button onClick={() => updateFruit(index)}>
              Update
            </button>

            <button onClick={() => deleteFruit(index)}>
              Delete
            </button>

          </div>
        ))}

      </div>
    </>
  )
}

export default App
