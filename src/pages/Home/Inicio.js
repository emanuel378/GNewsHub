
import { Link } from "react-router-dom";
import "./inicio.css";

function Inicio(){
    return(
        <div className="inicio-container">
            <h1>Seja bem vindo ao <span>WEBNOTICIA</span></h1>
            
            <p>
                Um site que mostra as notícias através da API <strong>GNews API</strong>, 
                fique por dentro de tudo que está acontecendo no mundo!
            </p>

            <div className="botoes">
                <Link to="/" className="btn home">Home</Link>
                <Link to="/noticias" className="btn noticias">Ver Notícias</Link>
            </div>
        </div>
    )
}

export default Inicio;