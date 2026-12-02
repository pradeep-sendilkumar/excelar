import {BrowseRouter, Routes ,Route,Link} from "react-router-dom";

<Link rel="stylesheet" href="/Register">Register</Link>
import Login from "./pages/Login";
import Register from "./pages/Register";
import Students from "./pages/Students";
function App(){
    return(
        <BrowserRouter>
        <nav>
            <Link to="/">Login</Link>
             <Link to="/register">Register</Link>
              <Link to="/students">Students</Link>
            </nav>
            <Routes>
                <Route path="/" element={<Login/>}/>
               <Route path="/register" element={<Register/>}/>
               <Route path="/students" element={<Students/>}/>
            </Routes>
     </BrowserRouter>
    )
};
export default App;
