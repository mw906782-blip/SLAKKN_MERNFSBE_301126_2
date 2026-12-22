import { useState } from "react";

const Day8task1 = () => {
  const [fruits, setFruits] = useState(["Apple", "Mango", "Watermelon"]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSave = (event) => {
    event.preventDefault();

    const fruitName = input.trim();
    if (!fruitName) return;

    if (editIndex === null) {
      setFruits((previousFruits) => [...previousFruits, fruitName]);
    } else {
      setFruits((previousFruits) =>
        previousFruits.map((fruit, index) =>
          index === editIndex ? fruitName : fruit,
        ),
      );
    }

    setInput("");
    setEditIndex(null);
  };

  const handleEdit = (index) => {
    setInput(fruits[index]);
    setEditIndex(index);
  };

  const handleDelete = (deleteIndex) => {
    setFruits((previousFruits) =>
      previousFruits.filter((_, index) => index !== deleteIndex),
    );

    if (editIndex === deleteIndex) {
      setInput("");
      setEditIndex(null);
    } else if (editIndex !== null && deleteIndex < editIndex) {
      setEditIndex((previousIndex) => previousIndex - 1);
    }
  };

  return (
    <div>
      <h2>Fruit Management</h2>

      <form onSubmit={handleSave}>
        <input
          type="text"
          placeholder="Enter the Fruit Name"
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button type="submit">{editIndex === null ? "Add" : "Update"}</button>
      </form>

      {fruits.map((fruit, index) => (
        <div key={`${fruit}-${index}`}>
          <span>{fruit}</span>
          <button type="button" onClick={() => handleEdit(index)}>
            Edit
          </button>
          <button type="button" onClick={() => handleDelete(index)}>
            Delete
          </button>
        </div>
      ))}

      <p>Total fruits: {fruits.length}</p>
    </div>
  );
};

export default Day8task1;
