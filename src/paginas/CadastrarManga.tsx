
import { useContext, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { cadastrarManga } from "../api";
import { UsuarioLogadoContext } from "../contexts/contextAuth";

function CadastrarManga() {
    const [mensagem, setMensagem] = useState("");
    const [erro, setErro] = useState(false);
    const [carregando, setCarregando] = useState(false);
    const [coverFile, setCoverFile] = useState<File | null>(null);
    const [coverPreview, setCoverPreview] = useState("");

    const login = useContext(UsuarioLogadoContext);

    useEffect(() => {
        return () => {
            if (coverPreview.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
        };
    }, [coverPreview]);

    function handleCoverChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0] ?? null;
        setCoverFile(file);
        setCoverPreview(file ? URL.createObjectURL(file) : "");
    }

    async function handleCadastrar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!login?.id) {
            setErro(true);
            setMensagem("Faça login para cadastrar um mangá.");
            return;
        }

        const formulario = event.currentTarget;
        const dadosFormulario = new FormData(formulario);

        const dados = {
            TITLE: String(dadosFormulario.get("title")),
            VOLUME_NUMBER: Number(dadosFormulario.get("volumeNumber")),
            ISBN: String(dadosFormulario.get("isbn")),
            AUTHOR: String(dadosFormulario.get("author")),
            PUBLISHER: String(dadosFormulario.get("publisher")),
            GENRE: String(dadosFormulario.get("genre")),
            SYNOPSIS: String(dadosFormulario.get("synopsis")),
            COVER_IMAGE_URL: "",
            USE_CONDITION: String(dadosFormulario.get("condition")) as
                "NOVO" | "SEMINOVO" | "USADO",
            OWNER_ID: login.id,
            NOTES: String(dadosFormulario.get("notes") || ""),
        };

        setMensagem("");
        setErro(false);
        setCarregando(true);

        try {
            await cadastrarManga(dados, coverFile);
            setMensagem("Mangá cadastrado com sucesso!");
            formulario.reset();
            setCoverFile(null);
            setCoverPreview("");
        } catch (error) {
            setErro(true);
            setMensagem(
                error instanceof Error
                    ? error.message
                    : "Erro ao cadastrar mangá."
            );
        } finally {
            setCarregando(false);
        }
    }

    return (
        <main className="perfil-container manga-form-container">
            <h1>Cadastrar mangá</h1>
            {mensagem && <div className={erro ? "alert-erro" : "alert-sucesso"} role={erro ? "alert" : "status"}>{mensagem}</div>}

            <form className="perfil-form" onSubmit={handleCadastrar}>
                <div className="manga-capa-section">
                    {coverPreview && (
                        <img src={coverPreview} alt="Prévia da capa do mangá" className="manga-capa-preview" />
                    )}
                    <div className="form-group">
                        <label htmlFor="coverImageUrl">Imagem da capa</label>
                        <input id="coverImageUrl" name="coverImageUrl" type="file" accept="image/*" onChange={handleCoverChange} required />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="title">Título</label>
                    <input id="title" name="title" required />
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="volumeNumber">Volume</label>
                        <input id="volumeNumber" name="volumeNumber" type="number" min="1" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="isbn">ISBN</label>
                        <input id="isbn" name="isbn" required />
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="author">Autor</label>
                    <input id="author" name="author" required />
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="publisher">Editora</label>
                        <input id="publisher" name="publisher" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="genre">Gênero</label>
                        <input id="genre" name="genre" required />
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="synopsis">Sinopse</label>
                    <textarea id="synopsis" name="synopsis" rows={4} required />
                </div>
                <div className="form-group">
                    <label htmlFor="condition">Condição</label>
                    <select id="condition" name="condition" defaultValue="NOVO">
                        <option value="NOVO">Novo</option>
                        <option value="SEMINOVO">Seminovo</option>
                        <option value="USADO">Usado</option>
                    </select>
                </div>
                <div className="form-group">
                    <label htmlFor="notes">Observações</label>
                    <textarea id="notes" name="notes" rows={3} />
                </div>

                <button className="btn-salvar" type="submit" disabled={carregando}>
                    {carregando ? "Cadastrando..." : "Cadastrar mangá"}
                </button>
            </form>
        </main>
    );
}

export default CadastrarManga;