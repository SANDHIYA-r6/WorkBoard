 import Navbar from "./src/components/Navbar.js";
 import Header from "./src/components/Header.js";
 import Body from "./src/components/Body.js";

 

import "./src/components/Body.css";
import "./src/components/Navbar.css";
import "./src/components/Header.css";

 const App = () =>
{
  return(
    <div className="app">
    <Navbar/>
    <Header/>
    <Body/>
   
    </div>
  )
}

export default App;