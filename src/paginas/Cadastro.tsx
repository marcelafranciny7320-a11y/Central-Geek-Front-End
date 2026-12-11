
import { useState, type FormEvent } from "react";
import { cadastrarUsuario } from "../api";

function Cadastro() {
    const [nome, setNome] = useState("");
    const [usuario, setUsuario] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [biografia, setBiografia] = useState("");
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [cidade, setCidade] = useState("");
    const [estado, setEstado] = useState("");
    const [telefone, setTelefone] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [carregando, setCarregando] = useState(false);

    async function handleCadastrar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setMensagem("");
        setCarregando(true);

        try {
            await cadastrarUsuario({
                DISPLAY_NAME: nome,
                USERNAME: usuario,
                EMAIL: email,
                PASSWORDHASH: senha,
                BIO: biografia,
                AVATAR_URL: avatarFile ? URL.createObjectURL(avatarFile) : undefined,
                CITY: cidade,
                STATE: estado,
                PHONE_NUMBER: telefone,

            });

            setMensagem("Cadastro realizado com sucesso!");
            setNome("");
            setUsuario("");
            setEmail("");
            setSenha("");
        } catch (error) {
            setMensagem(
                error instanceof Error
                    ? error.message
                    : "Erro ao realizar cadastro."
            );
        } finally {
            setCarregando(false);
        }
    }

    return (
        <form onSubmit={handleCadastrar} className="formulario">
            <h1>Cadastro</h1>

            <label htmlFor="nome">Nome:</label>
            <input
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Digite seu nome"
                required
            />

            <br /><br />

            <label htmlFor="usuario">Nome de usuário:</label>
            <input
                id="usuario"
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Escolha um usuário"
                required
            />

            <br /><br />

            <label htmlFor="email">E-mail:</label>
            <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu e-mail"
                required
            />

            <br /><br />

            <label htmlFor="senha">Senha:</label>
            <input
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite sua senha"
                required
            />

            {/*comentario separacao*/}

             <br /><br />

            <label htmlFor="biografia">Biografia:</label>
            <input
                id="biografia"
                type="text"
                value={biografia}
                onChange={(e) => setBiografia(e.target.value)}
                placeholder="Digite sua biografia"
                required
            />

              <br /><br />

            <label htmlFor="avatar">Avatar:</label>
            <input
                id="avatar"
                type="file"
                onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                placeholder="Coloque seu avatar"
                required
            />

              <br /><br />

            <label htmlFor="cidade">Cidade:</label>
            <input
                id="cidade"
                type="text"
                value={cidade}
                onChange={(e) => setCidade(e.target.value)}
                placeholder="Digite sua senha"
                required
            />

              <br /><br />

            <label htmlFor="estado">Estado:</label>
            <input
                id="estado"
                type="text"
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
                placeholder="Digite seu estado"
                required
            />

              <br /><br />

            <label htmlFor="telefone">Telefone:</label>
            <input
                id="telefone"
                type="text"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
                placeholder="Digite sua senha"
                required
            />

            <br /><br />

            <button className="botao1" type="submit" disabled={carregando}>
                {carregando ? "Cadastrando..." : "Cadastrar"}
            </button>

            {mensagem && <p role="status">{mensagem}</p>}
        </form>
    );
}

export default Cadastro;