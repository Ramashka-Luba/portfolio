import './App.scss'
import {Home} from "./components/pages/home/Home";
import {About} from "./components/pages/about/About";
import {Service} from "./components/pages/service/Service";
import {Portfolio} from "./components/pages/portfolio/Portfolio";
import {Contact} from "./components/pages/contact/Contact";

function App() {

    return (
        <div className="App">
            <Home/>
            <About/>
            <Service/>
            <Portfolio/>
            <Contact/>
        </div>
    )
}

export default App
