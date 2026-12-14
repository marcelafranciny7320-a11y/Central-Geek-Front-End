const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:3000"
).replace(/\/$/, "");

// Tipos dos mangás

export interface MangaDTO {
    ID: string;
    TITLE: string;
    VOLUME_NUMBER: number;
    ISBN: string;
    AUTHOR: string;
    PUBLISHER: string;
    GENRE: string;
    SYNOPSIS: string;
    COVER_IMAGE_URL: string;
    USE_CONDITION: string;
    OWNER_ID: string;
    OWNER: ProprietarioMangaDTO;
    NOTES: string;
}

export interface CriarMangaDTO {
    TITLE: string;
    VOLUME_NUMBER: number;
    ISBN: string;
    AUTHOR: string;
    PUBLISHER: string;
    GENRE: string;
    SYNOPSIS: string;
    COVER_IMAGE_URL: string;
    USE_CONDITION: string;
    OWNER_ID: string;
    NOTES: string;
}

interface RespostaListaMangas {
    message: string;
    mangas: MangaDTO[];
}

interface RespostaMangaPorId {
    message: string;
    manga: MangaDTO;
}

export interface RespostaCadastroManga {
    message: string;
    manga: string;
}

export interface ProprietarioMangaDTO {
    ID: string;
    EMAIL: string;
    DISPLAY_NAME: string;
    PHONE_NUMBER: string;
    AVATAR_URL?: string;
}

// Tipos de usuários

export interface UsuarioDTO {
    ID?: string;
    EMAIL: string;
    USERNAME: string;
    PASSWORDHASH: string;
    DISPLAY_NAME: string;
    BIO?: string;
    AVATAR_URL?: string;
    CITY?: string;
    STATE?: string;
    PHONE_NUMBER: string; 
}

export interface alteraUsuarioDTO{
    USERNAME: string;
    DISPLAY_NAME: string;
    EMAIL: string;
    AVATAR_URL: string;
    BIO: string;
    CITY: string;
    STATE: string,
    PHONE_NUMBER: string;
}

export interface RespostaLogin {
    usuario: UsuarioDTO;
}

export interface LoginDTO {
    EMAIL: string;
    PASSWORDHASH: string;
}

// Função central para requisições

async function requisicaoAPI<T>(
    endpoint: string,
    metodo: string = "GET",
    dados?: unknown
): Promise<T> {
    const isFormData = typeof FormData !== "undefined" && dados instanceof FormData;

    const resposta = await fetch(`${API_URL}${endpoint}`, {
        method: metodo,
        headers: {
            ...(dados !== undefined && !isFormData
                ? { "Content-Type": "application/json" }
                : {}),
        },
        ...(dados !== undefined
            ? { body: isFormData ? dados : JSON.stringify(dados) }
            : {}),
    });

    if (!resposta.ok) {
        const mensagem = await resposta.text();

        throw new Error(
            mensagem || `Erro na API: ${resposta.status}`
        );
    }

    if (resposta.status === 204) {
        return undefined as T;
    }

    const texto = await resposta.text();

    if (!texto) {
        return undefined as T;
    }

    return JSON.parse(texto) as T;
}

// MANGÁS

export async function listarMangas(): Promise<MangaDTO[]> {
    const resposta = await requisicaoAPI<RespostaListaMangas>("/mangas");

    return resposta.mangas;
}

export async function buscarMangaPorId(id: string): Promise<MangaDTO> {
    const resposta = await requisicaoAPI<RespostaMangaPorId>(`/mangas/${id}`);

    if (!resposta.manga) {
        throw new Error(resposta.message || "Mangá não encontrado.");
    }

    return resposta.manga;
}

export async function listarMeusMangas(id: string): Promise<MangaDTO[]> {
    const resposta = await requisicaoAPI<RespostaListaMangas>(`/mangas/usuario/${id}`);

    return resposta.mangas;
}

export async function cadastrarManga(dados: CriarMangaDTO) {
    return await requisicaoAPI<RespostaCadastroManga>(
        "/mangas",
        "POST",
        dados
    );
}

export async function atualizarManga(
    id: string,
    dados: Partial<CriarMangaDTO>
) {
    return await requisicaoAPI<unknown>(`/mangas/${id}`, "PUT", dados);
}

export async function excluirManga(id: string) {
    return await requisicaoAPI<void>(`/mangas/${id}`, "DELETE");
}

// USUÁRIOS

export async function cadastrarUsuario(dados: UsuarioDTO) {
    return await requisicaoAPI<unknown>("/usuarios", "POST", dados);
}

export async function loginUsuario(dados: LoginDTO) {
    const retorno = await requisicaoAPI<RespostaLogin>("/usuarios/login", "POST", dados);
    return retorno.usuario
}

export async function atualizarUsuario(id: string, dados: Partial<alteraUsuarioDTO>, avatarFile: File | null) {
    const formData = new FormData();

    formData.append("dados", JSON.stringify(dados));

    Object.entries(dados).forEach(([campo, valor]) => {
        if (valor !== undefined && valor !== null) {
            formData.append(campo, String(valor));
        }
    });

    if (avatarFile) {
        formData.append("avatarFile", avatarFile, avatarFile.name);
    }

    return await requisicaoAPI<unknown>(`/usuarios/${id}`, "PUT", formData);
}

// NEGOCIAÇÕES

export async function listarNegociacoes<T = unknown>() {
    return await requisicaoAPI<T>("/negociacoes");
}

export async function criarNegociacao<T = unknown>(dados: unknown) {
    return await requisicaoAPI<T>("/negociacoes", "POST", dados);
}