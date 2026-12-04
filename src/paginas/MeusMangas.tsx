
import MeuManga from '../Componentes/MeuManga/index.tsx';

function MeusMangas() {

    return(
        <div>
            <div className="MeusMangas-Superior">
                <h1>
                 Meus <span>Mangas</span>
                </h1>
                <h2>Gerencie seus mangás anunciados no Central Geek</h2>
            </div>

            <div className="MeusMangas-Inferior">
                  <MeuManga />
                   <MeuManga />
                    <MeuManga />
     
     
     {/* <MeuManga />    <MeuManga />   <MeuManga /> */}

     
            </div>
        </div>
    )
}

export default MeusMangas;