import { BrowserRouter, Route, Routes } from "react-router-dom";
import Inicio from "./pages/Home/Inicio";
import Noticias from "./pages/Noticias/noticias";

function RoutesApp(){
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Inicio/>} />
            <Route path="/noticias" element={<Noticias/>}/>
         


        </Routes>
        
        
        </BrowserRouter>
    )
}
export default RoutesApp;