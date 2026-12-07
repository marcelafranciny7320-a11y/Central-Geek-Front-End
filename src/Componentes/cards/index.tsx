import { useNavigate } from "react-router-dom";
import type { tpCards } from "../../types/cards";

type Props = {
    manga: tpCards;
};

function Card({ manga }: Props) {
    const navegador = useNavigate();

    return (
        <div className="card">

            <div className="card-image-container">
                <img
                    className="card-image"
                    src={manga.COVER_IMAGE_URL}
                    alt={`Capa do mangá ${manga.TITLE}`}
                />
            </div>

            <div className="card-content">
                <h3>{manga.TITLE}</h3>

                <p>
                    Volume: <b>{manga.VOLUME_NUMBER}</b>
                </p>

                <p>
                    Autor: <b>{manga.AUTHOR}</b>
                </p>

                <p>
                    Editora: <b>{manga.PUBLISHER}</b>
                </p>

                <p>
                    ISBN: <b>{manga.ISBN}</b>
                </p>

                <br />

                <button
                    className="card-button"
                    onClick={() => navegador(`/manga/${manga.ID}`)}
                >
                    Ver mais
                </button>
            </div>

        </div>
    );
}

export default Card;