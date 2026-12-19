import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";


const Password = () => {

   const [show, setShow] = useState(false);

  const handleshow = () => {
    setShow(!show)
  }
  return (
    <>
    <div className="flex justify-center items-center bg-black min-h-screen text-white p-2 gap-4">
      
        <div>
            <label>Password</label>
        </div>
        
            <div>
                <input
            type={show ? "text" : "password"}
            placeholder="Enter Your Password"
          />
            </div>

          <div>
            <button onClick={handleshow} type="button">
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
          </div>
        
        
      </div>

    </>)
}
export default Password