function MeuManga () {
    return (
        <div className="MeuManga">
            
            <div className="MeuManga-Imagem">
                <img src="https://static.wikia.nocookie.net/onepiece/images/0/0e/Volume_1.png/revision/latest/thumbnail/width/360/height/360?cb=20240817155640&path-prefix=pt"
                 alt="One Piece" />
            </div>

            <div className="MeuManga-Informacoes">
                <h3>One Piece</h3>

                <p>Volume: <b>1</b></p>

                <p>Autor: <b>Eichiiro Oda</b></p>

                <p>Editora: <b>Panini</b></p>

                <p>ISBN: <b>978-85-359-0001-0</b></p>

            </div>

            <br />

            <div className="MeuManga-Botoes">
                <button className="MeuManga-Botao-Editar">Editar</button>
                <button className="MeuManga-Botao-Excluir">Excluir</button>
            </div>

             {/*  */}
             <button className="MeuManga-Botao-Detalhes">Anunciar</button>

        </div>
    )
}

export default MeuManga;