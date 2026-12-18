import { useNavigate } from "react-router-dom"


const Home = () => {
    const navigate = useNavigate()
  return (
    <>
    <div className="min-h-screen flex justify-center items-center">
     <div className="flex flex-col text-center justify-center gap-10 mt-10 bg-amber-400 rounded-2xl text-white w-100 h-70 items-center content-center ">
      <div className=" text-2xl">
        <h2>This is Home</h2>
        <p>Welcome to the home page</p>
      </div>
      <div className="flex gap-8">
        <button onClick={() => navigate("/Contact")} className="bg-black w-20 p-1 rounded-xl">Next</button>
        
      </div>
    </div>
    </div>
    </>
  )
}

export default Home