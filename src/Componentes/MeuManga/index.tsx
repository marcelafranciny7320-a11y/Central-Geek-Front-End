
import type { MangaDTO } from "../../api";

type Props = {
    manga: MangaDTO;
};

function MeuManga({ manga }: Props) {

    return (
        <div className="MeuManga">

            <div className="MeuManga-Imagem">
                <img
                    src={manga.coverImageUrl}
                    alt={`Capa do mangá ${manga.title}`}
                />
            </div>

            <div className="MeuManga-Informacoes">
                <h3>{manga.title}</h3>

                <p>Volume: <b>{manga.volumeNumber}</b></p>
                <p>Autor: <b>{manga.author}</b></p>
                <p>Editora: <b>{manga.publisher}</b></p>
                <p>ISBN: <b>{manga.isbn}</b></p>
            </div>

            <br />

            <div className="MeuManga-Botoes">
                <button className="MeuManga-Botao-Editar">
                    Editar
                </button>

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
