
import Menubar from "../components/Menubar.jsx"
import Welcomebar from "../components/Welcomebar.jsx"
import Footer from "../components/Footer.jsx"


const Welcome = () => {
    return (

        <div className="flex flex-col items-center justify content center min-vh-100">
            <Menubar />
            <Welcomebar />
            <Footer />

        </div>
    )
}

export default Welcome