import { useParams } from "react-router-dom";

function Negociar () {
    const { id } = useParams();

    return (
        <div className="Negociar-principal">

            <div className="Negociar-superior">
                <h1>Negociar</h1>
            </div>

            <div className="Negociar-inferior">
                
            </div>

        </div>
    )
}

export default Negociar;