
import type { MangaDTO } from "../../api";
import { Link } from "react-router-dom";

type Props = {
    manga: MangaDTO;
};

function MeuManga({ manga }: Props) {

    return (
        <div className="MeuManga">

            <div className="MeuManga-Imagem">
                <img
                    src={manga.COVER_IMAGE_URL}
                    alt={`Capa do mangá ${manga.TITLE}`}
                />
            </div>

            <div className="MeuManga-Informacoes">
                <h3>{manga.TITLE}</h3>

                <p>Volume: <b>{manga.VOLUME_NUMBER}</b></p>
                <p>Autor: <b>{manga.AUTHOR}</b></p>
                <p>Editora: <b>{manga.PUBLISHER}</b></p>
                <p>ISBN: <b>{manga.ISBN}</b></p>
            </div>

            <br />

            <div className="MeuManga-Botoes">
                <Link className="MeuManga-Botao-Editar" to={`/mangas/${manga.ID}/editar`}>
                    Editar
                </Link>

                <button className="MeuManga-Botao-Excluir">
                    Excluir
                </button>
            </div>

            <button className="MeuManga-Botao-Detalhes">
                Anunciar
            </button>

        </div>
    );
}

export default MeuManga;
