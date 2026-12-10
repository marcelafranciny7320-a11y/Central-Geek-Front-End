
function Negociar() {

    return (
        <div className="Negociar">

            <div className="Negociar-Cabecalho">
                <h1>Negociar mangá</h1>

                <p>
                    Cadastre seu mangá e encontre pessoas interessadas em negociar.
                </p>
            </div>

            {/* CONTEÚDO */}
            <div className="Negociar-Conteudo">

                {/* FORMULÁRIO */}
                <div className="Negociar-Formulario">

                    <h2>Informações do mangá</h2>

                    <div className="Negociar-Campo">

                        <label>Selecione um mangá da sua coleção</label>

                        <select>
                            <option>Escolha um mangá</option>
                            <option>Naruto - Volume 01</option>
                            <option>One Piece - Volume 02</option>
                        </select>

                    </div>

                    <div className="Negociar-Resumo">

                        <div className="Negociar-Imagem">
                            <img
                                src="https://placehold.co/120x170"
                                alt="Capa do mangá"
                            />
                        </div>

                        <div className="Negociar-Informacoes">

                            <h3>Nome do mangá</h3>

                            <p>Volume 01</p>

                            <p>Autor do mangá</p>

                        </div>

                    </div>

                    <div className="Negociar-Campo">

                        <label>Condição do exemplar</label>

                        <select>
                            <option>Selecione a condição</option>
                            <option>Novo</option>
                            <option>Excelente</option>
                            <option>Muito bom</option>
                            <option>Bom</option>
                            <option>Regular</option>
                        </select>

                    </div>

                    <div className="Negociar-Campo">

                        <label>O que você procura em troca?</label>

                        <select>
                            <option>Qualquer mangá</option>
                            <option>Um volume específico</option>
                            <option>Uma coleção específica</option>
                            <option>Troca com volta em dinheiro</option>
                        </select>

                    </div>

                    <div className="Negociar-Campo">

                        <label>Descrição adicional</label>

                        <textarea
                            rows={5}
                            placeholder="Descreva o estado do mangá e o que você procura..."
                        />

                    </div>

                    <div className="Negociar-Acoes">

                        <button className="Negociar-Cancelar">
                            Cancelar
                        </button>

                        <button className="Negociar-Publicar">
                            Disponibilizar para negociação
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Negociar;
