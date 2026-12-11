

function CardMinhaNegociacao() {

    return (
        <div className="CardMinhaNegociacao">

            <div className="CardMinhaNegociacao-Imagem">
                <img
                    src="https://placehold.co/300x420/151f37/F8FAFC?text=One+Piece"
                    alt="Capa do mangá One Piece"
                />
            </div>

            <div className="CardMinhaNegociacao-Informacoes">

                <h1>One Piece</h1>

                <h2>Volume 1</h2>

                <h3>Condição do mangá</h3>
                <p>Excelente</p>

                <h3>O que procuro em troca</h3>
                <p>Qualquer mangá</p>

            </div>

             <div className="MinhasNegociacoes-Acoes">

               <button className="MinhasNegociacoes-Botao-editar">
                       Editar
               </button>

               <button className="MinhasNegociacoes-Botao-excluir">
                       Excluir
               </button>

            </div>

        </div>
    );
}

export default CardMinhaNegociacao;
