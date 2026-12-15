import { useContext, useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { atualizarUsuario, resolverUrlArquivo, type alteraUsuarioDTO } from '../api';
import { UsuarioLogadoContext } from '../contexts/contextAuth';
import { useNavigate } from 'react-router-dom';

interface UserProfile {
    USERNAME: string;
    DISPLAY_NAME: string;
    EMAIL: string;
    AVATAR_URL: string;
    BIO: string;
    CITY: string;
    STATE: string;
    PHONE_NUMBER: string;
}

const AVATAR_PADRAO = 'https://live.staticflickr.com/65535/53935856585_1646638f45_6k.jpg';

export function Perfil() {

    const navigate = useNavigate();
    const login = useContext(UsuarioLogadoContext);

    const criarPerfilDoContexto = (): UserProfile => ({
        USERNAME: login?.username ?? '',
        DISPLAY_NAME: login?.displayName ?? login?.username ?? '',
        EMAIL: login?.email ?? '',
        AVATAR_URL: login?.avatarUrl ?? AVATAR_PADRAO,
        BIO: login?.bio ?? '',
        CITY: login?.city ?? '',
        STATE: login?.state ?? '',
        PHONE_NUMBER: login?.phoneNumber ?? '',
    });

    const [profile, setProfile] = useState<UserProfile>(criarPerfilDoContexto);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState(login?.avatarUrl || AVATAR_PADRAO);
    const [mensagemSucesso, setMensagemSucesso] = useState(false);
    const [mensagemErro, setMensagemErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    useEffect(() => {
        if (!login) return;

        setProfile(criarPerfilDoContexto());
        setAvatarPreview(login.avatarUrl || AVATAR_PADRAO);
        // A atualização abaixo depende dos valores do contexto de autenticação.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [login?.id, login?.email, login?.username, login?.displayName, login?.bio,
        login?.avatarUrl, login?.city, login?.state, login?.phoneNumber]);

    useEffect(() => {
        return () => {
            if (avatarPreview.startsWith('blob:')) {
                URL.revokeObjectURL(avatarPreview);
            }
        };
    }, [avatarPreview]);

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setProfile((prev) => ({ ...prev, [name]: value }));
    };

    const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;

        if (avatarPreview.startsWith('blob:')) {
            URL.revokeObjectURL(avatarPreview);
        }

        setAvatarFile(file);
        setAvatarPreview(file ? URL.createObjectURL(file) : (login?.avatarUrl || AVATAR_PADRAO));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!login?.id) {
            setMensagemErro('Usuário não autenticado. Faça login novamente.');
            return;
        }

        setCarregando(true);
        setMensagemErro('');

        const dados: Partial<alteraUsuarioDTO> = { ...profile };

        try {
            const retorno = await atualizarUsuario(login.id, dados, avatarFile);

            const novaAvatarUrl = retorno.avatarUrl
                ? resolverUrlArquivo(retorno.avatarUrl)
                : profile.AVATAR_URL;

            login.setUsername(profile.USERNAME);
            login.setDisplayName(profile.DISPLAY_NAME);
            login.setEmail(profile.EMAIL);
            login.setBio(profile.BIO);
            login.setAvatarUrl(novaAvatarUrl);
            setAvatarPreview(novaAvatarUrl);
            setProfile((anterior) => ({ ...anterior, AVATAR_URL: novaAvatarUrl }));
            login.setCity(profile.CITY);
            login.setState(profile.STATE);
            login.setPhoneNumber(profile.PHONE_NUMBER);

            setMensagemSucesso(true);
            setAvatarFile(null);
            setTimeout(() => setMensagemSucesso(false), 3000);

            navigate('/');
        } catch (error) {
            setMensagemErro(error instanceof Error ? error.message : 'Não foi possível atualizar o perfil.');
        } finally {
            setCarregando(false);
        }
    };

    return (
        <main className='perfil-container'>
            <h1>Meu Perfil</h1>

            {mensagemSucesso && (
                <div className='alert-sucesso'>Perfil atualizado com sucesso!</div>
            )}
            {mensagemErro && (
                <div className='alert-sucesso' role='alert'>{mensagemErro}</div>
            )}

            <form onSubmit={handleSubmit} className='perfil-form'>
                <div className='avatar-section'>
                    <img
                        src={avatarPreview}
                        alt={`Foto de ${profile.DISPLAY_NAME || profile.USERNAME}`}
                        className='perfil-avatar-preview'
                    />

                    <div className='form-group'>
                        <label htmlFor='avatar'>Imagem de perfil</label>
                        <input
                            id='avatar'
                            name='avatar'
                            type='file'
                            accept='image/*'
                            onChange={handleAvatarChange}
                        />
                    </div>
                </div>

                <div className='form-group'>
                    <label htmlFor='USERNAME'>Nome de usuário</label>
                    <input
                        type='text'
                        id='USERNAME'
                        name='USERNAME'
                        value={profile.USERNAME}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className='form-group'>
                    <label htmlFor='DISPLAY_NAME'>Nome completo</label>
                    <input
                        type='text'
                        id='DISPLAY_NAME'
                        name='DISPLAY_NAME'
                        value={profile.DISPLAY_NAME}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className='form-group'>
                    <label htmlFor='EMAIL'>E-mail</label>
                    <input
                        type='email'
                        id='EMAIL'
                        name='EMAIL'
                        value={profile.EMAIL}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className='form-group'>
                    <label htmlFor='CITY'>Cidade</label>
                    <input
                        type='text'
                        id='CITY'
                        name='CITY'
                        value={profile.CITY}
                        onChange={handleChange}
                    />
                </div>

                <div className='form-group form-group-short'>
                    <label htmlFor='STATE'>Estado</label>
                    <input
                        type='text'
                        id='STATE'
                        name='STATE'
                        value={profile.STATE}
                        onChange={handleChange}
                        maxLength={2}
                    />
                </div>

                <div className='form-group'>
                    <label htmlFor='PHONE_NUMBER'>WhatsApp</label>
                    <input
                        type='text'
                        id='PHONE_NUMBER'
                        name='PHONE_NUMBER'
                        value={profile.PHONE_NUMBER}
                        onChange={handleChange}
                        placeholder='(00) 00000-0000'
                    />
                </div>

                <div className='form-group'>
                    <label htmlFor='BIO'>Biografia / Sobre você</label>
                    <textarea
                        id='BIO'
                        name='BIO'
                        value={profile.BIO}
                        onChange={handleChange}
                        placeholder='Conte um pouco sobre suas coleções e mangás favoritos...'
                    />
                </div>

                <button type='submit' className='btn-salvar' disabled={carregando}>
                    {carregando ? 'Salvando...' : 'Salvar Alterações'}
                </button>
            </form>
        </main>
    );
}