import { useNavigate } from "react-router-dom"

const Contact = () => {
    const navigate = useNavigate()
  return (
    <>
    <div className="min-h-screen flex justify-center items-center">
     <div className="flex flex-col text-center justify-center gap-10 mt-10 bg-amber-400 rounded-2xl text-white w-100 h-70 items-center content-center ">
      <div className=" text-2xl">
        <h2>This is Contact</h2>
        <p>Welcome to the Contact page</p>
      </div>
      <div className="flex gap-8">
        <button onClick={() => navigate("/About")} className="bg-black w-20 p-1 rounded-xl">Next</button>
        <button onClick={() => navigate(-1)}  className="bg-black w-20 p-1 rounded-xl">Back</button>
      </div>
    </div>
    </div>
    </>
  )
}

export default Contact