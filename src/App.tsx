import './App.scss'
import {Home} from "./features/pages/home/Home";
import {About} from "./features/pages/about/About";
import {Service} from "./features/pages/service/Service";
import {Portfolio} from "./features/pages/portfolio/Portfolio";
import {Contact} from "./features/pages/contact/Contact";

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
