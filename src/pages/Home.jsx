import Header from "../components/Header.jsx"
import Menubar from "../components/Menubar.jsx"
import Footer from "../components/Footer.jsx"
import Login from "./Login.jsx"
import Welcome from "./Welcome.jsx"

const Home = () => {
  return (

    <div className="flex flex-col items-center justify-content-center min-vh-100 ">
      <Menubar />
      <Header />
      <Footer />

    </div>
  )
}

export default Home