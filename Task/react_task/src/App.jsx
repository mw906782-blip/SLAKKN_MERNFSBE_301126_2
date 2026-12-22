import Home from "./Home";
import Day8task1 from "./React/Day8task1";
import { Routes, Route } from "react-router-dom";
const App = () => {
  return (
    <>
    
      <Routes>
        <Route path="/Day8task1" element={<Day8task1 />}/>
      </Routes>
    
    </>
  );
};

export default App;
