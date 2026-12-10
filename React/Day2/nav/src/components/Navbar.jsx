import Footer from "./Footer"

const Navbar = () => {
  return (
    <>
    <div className="flex justify-between p-3 rounded-xl bg-amber-300 text-white">
        <div className="pl-3">
            <h4>logo</h4>
        </div>
        <div className="flex flex-row gap-8 pr-3">
            <a href="#">Home</a>
            <a href="#">Contact</a>
            <a href="#">Help</a>
        </div>
    </div>
    <Footer/>

    </>
  )
}

export default Navbar