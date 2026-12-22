import react from "./assets/images/reactlogo.png"
import {Link} from "react-router-dom";
const Home = () => {
  return (
    <>
    <section>
       <div className="text-center">
         <h1 className="text-white text-3xl font-bold pt-4">
            Welcome To My Journey
         </h1>
       </div>
    </section>
    <section>
        <div className="min-h-screen flex flex-wrap justify-center items-center content-center gap-8 max-w-5xl mx-auto mt-10 ">
           <div>
                <div className="group w-65 h-55 rounded-3xl bg-white/10 border border-white/30 shadow-lg backdrop-filter backdrop-blur-[12px]  flex flex-col justify-evenly text-center transition-transform duration-600 hover:-translate-y-5">
                    <img src={react} alt="logo" />
                    <h1 className="text-white text-2xl font-bold">React Revision</h1>
                    <Link to="/day8task1">Task-1</Link>
                </div>
            </div>
        </div>
    </section>

    </>
  )
}

export default Home