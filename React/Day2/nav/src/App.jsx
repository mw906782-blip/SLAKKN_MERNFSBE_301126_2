import Navbar from './components/Navbar';
import Student from './components/Student';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />
        <div className="flex-1">
          <Student/>
        </div>
      <Footer />

    </div>
  )
}

export default App;