import { useState } from "react";

const App = () => {
  // Initial object
  const [user, setUser] = useState({
    name: "Bala",
    age: 22,
    city: "Chennai",
  });

  // 1. Add email
  const addEmail = () => {
    setUser({
      ...user,
      email: "bala@gmail.com",
    });
  };

  // 2. Update name
  const updateName = () => {
    setUser({
      ...user,
      name: "Mahi",
    });
  };

  // 3. Update age
  const updateAge = () => {
    setUser({
      ...user,
      age: 23,
    });
  };

  // 4. Delete city
  const deleteCity = () => {
    const { city, ...remainingUser } = user;

    setUser(remainingUser);
  };

  // 5. Update multiple properties
  const updateMultiple = () => {
    setUser({
      ...user,
      name: "Mahi",
      age: 25,
    });
  };

  return (
    <div>
      <h1>User Profile Management</h1>

      <button onClick={addEmail}>Add Email</button>
      <button onClick={updateName}>Update Name</button>
      <button onClick={updateAge}>Update Age</button>
      <button onClick={deleteCity}>Delete City</button>
      <button onClick={updateMultiple}>Update Multiple</button>

      <h2>User Details</h2>

      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
      <p>City: {user.city}</p>
      <p>Email: {user.email}</p>

      <h2>Updated Object</h2>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
};

export default App;
