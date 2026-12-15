import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { atualizarManga, buscarMangaPorId, resolverUrlArquivo, type MangaDTO } from "../api";

function EditarManga() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [manga, setManga] = useState<MangaDTO | null>(null);
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [coverPreview, setCoverPreview] = useState("");
    const [mensagemSucesso, setMensagemSucesso] = useState("");
    const [mensagemErro, setMensagemErro] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);

    useEffect(() => {
        let ativo = true;

        async function carregarManga() {
            if (!id) {
                setMensagemErro("Identificador do mangá não informado.");
                setCarregando(false);
                return;
            }

            try {
                const dados = await buscarMangaPorId(id);
                if (!ativo) return;
                setManga(dados);
                setCoverPreview(dados.COVER_IMAGE_URL || "");
            } catch (error) {
                if (ativo) {
                    setMensagemErro(error instanceof Error ? error.message : "Não foi possível carregar o mangá.");
                }
            } finally {
                if (ativo) setCarregando(false);
            }
        }

        carregarManga();
        return () => { ativo = false; };
    }, [id]);

    useEffect(() => {
        return () => {
            if (coverPreview.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
        };
    }, [coverPreview]);

    function handleCoverChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0] ?? null;
        setCoverFile(file);
        setCoverPreview(file ? URL.createObjectURL(file) : (manga?.COVER_IMAGE_URL ?? ""));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!id || !manga) return;

        const campos = new FormData(event.currentTarget);
        const dados = {
            TITLE: String(campos.get("title") ?? ""),
            VOLUME_NUMBER: Number(campos.get("volumeNumber")),
            ISBN: String(campos.get("isbn") ?? ""),
            AUTHOR: String(campos.get("author") ?? ""),
            PUBLISHER: String(campos.get("publisher") ?? ""),
            GENRE: String(campos.get("genre") ?? ""),
            SYNOPSIS: String(campos.get("synopsis") ?? ""),
            COVER_IMAGE_URL: manga.COVER_IMAGE_URL,
            USE_CONDITION: String(campos.get("condition") ?? "NOVO") as "NOVO" | "SEMINOVO" | "USADO",
            OWNER_ID: manga.OWNER_ID ?? manga.OWNER?.ID,
            NOTES: String(campos.get("notes") ?? ""),
        };

        setSalvando(true);
        setMensagemErro("");
        setMensagemSucesso("");

        try {
            const retorno = await atualizarManga(id, dados, coverFile);
            if (retorno.coverImageUrl) {
                const novaCapa = resolverUrlArquivo(retorno.coverImageUrl);
                setCoverPreview(novaCapa);
                setManga((anterior) => anterior ? { ...anterior, COVER_IMAGE_URL: novaCapa } : anterior);
            }
            setMensagemSucesso("Mangá atualizado com sucesso!");
            setCoverFile(null);

            navigate("/MeusMangas");
        } catch (error) {
            setMensagemErro(error instanceof Error ? error.message : "Não foi possível atualizar o mangá.");
        } finally {
            setSalvando(false);
        }
    }

    if (carregando) {
        return <main className="perfil-container manga-form-container"><p>Carregando mangá...</p></main>;
    }

    if (mensagemErro && !manga) {
        return (
            <main className="perfil-container manga-form-container">
                <div className="alert-erro" role="alert">{mensagemErro}</div>
                <button className="btn-salvar" type="button" onClick={() => navigate(-1)}>Voltar</button>
            </main>
        );
    }

    if (!manga) return null;

    return (
        <main className="perfil-container manga-form-container">
            <h1>Editar mangá</h1>
            {mensagemSucesso && <div className="alert-sucesso" role="status">{mensagemSucesso}</div>}
            {mensagemErro && <div className="alert-erro" role="alert">{mensagemErro}</div>}

            <form className="perfil-form" onSubmit={handleSubmit}>
                <div className="manga-capa-section">
                    {coverPreview && (
                        <img src={coverPreview} alt={`Capa de ${manga.TITLE}`} className="manga-capa-preview" />
                    )}
                    <div className="form-group">
                        <label htmlFor="coverImageUrl">Alterar imagem da capa</label>
                        <input id="coverImageUrl" name="coverImageUrl" type="file" accept="image/*" onChange={handleCoverChange} />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="title">Título</label>
                    <input id="title" name="title" defaultValue={manga.TITLE} required />
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="volumeNumber">Volume</label>
                        <input id="volumeNumber" name="volumeNumber" type="number" min="1" defaultValue={manga.VOLUME_NUMBER} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="isbn">ISBN</label>
                        <input id="isbn" name="isbn" defaultValue={manga.ISBN} required />
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="author">Autor</label>
                    <input id="author" name="author" defaultValue={manga.AUTHOR} required />
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="publisher">Editora</label>
                        <input id="publisher" name="publisher" defaultValue={manga.PUBLISHER} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="genre">Gênero</label>
                        <input id="genre" name="genre" defaultValue={manga.GENRE} required />
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="synopsis">Sinopse</label>
                    <textarea id="synopsis" name="synopsis" rows={4} defaultValue={manga.SYNOPSIS} required />
                </div>
                <div className="form-group">
                    <label htmlFor="condition">Condição</label>
                    <select id="condition" name="condition" defaultValue={manga.USE_CONDITION}>
                        <option value="NOVO">Novo</option>
                        <option value="SEMINOVO">Seminovo</option>
                        <option value="USADO">Usado</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="notes">Observações</label>
                    <textarea id="notes" name="notes" rows={3} defaultValue={manga.NOTES} />
                </div>

                <button className="btn-salvar" type="submit" disabled={salvando}>
                    {salvando ? "Salvando..." : "Salvar alterações"}
                </button>
            </form>
        </main>
    );
}

export default EditarManga;