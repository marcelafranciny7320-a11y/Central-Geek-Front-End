import CardMinhaNegociacao from "../Componentes/CardMinhaNegociaçao";

function MinhasNegociacoes() {

    return (
        <div>

            <div className="MinhasNegociacoes-Superior">
                <h1>
                    Minhas <span>Negociações</span>
                </h1>

                <h2>
                    Gerencie seus mangás disponibilizados para negociação no Central Geek
                </h2>
            </div>

            <div className="MinhasNegociacoes-Inferior">

                <CardMinhaNegociacao />
                <CardMinhaNegociacao />
                <CardMinhaNegociacao />

            </div>

        </div>
    );
}

export default MinhasNegociacoes;
