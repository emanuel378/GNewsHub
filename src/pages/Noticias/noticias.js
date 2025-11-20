import { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
import "./noticias.css";

function Noticias(){
    const [noticia, setNoticia] = useState([]);

    useEffect(() => {
        function ApiNoticia(){
            let url =
            "https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=3&apikey=0c591d2bbb90bec57cd778ddbbc7cc1d";

            fetch(url)
            .then(resposta => resposta.json())
            .then(dados => {
                console.log(dados.articles);
                setNoticia(dados.articles);
            });
        }
        ApiNoticia();
    }, []);

    return(
        <div className="noticias-container">
            
            <div className="botoes">
                <Link to="/" className="btn home">Home</Link>
                <Link to="/noticias" className="btn noticias">Ver Notícias</Link>
            </div>

            {noticia.map((item) => (
                <article className="card" key={item.title}>
                    <h2>{item.title}</h2>

                    <img src={item.image} alt="Notícia" />

                    <p>{item.description}</p>

                    <p>{item.content}</p>

                </article>
            ))}
        </div>
    );
}

export default Noticias;
