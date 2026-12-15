
import "./Estilo/estilo.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Cadastro from "./paginas/Cadastro";
import CadastrarManga from "./paginas/CadastrarManga";
import Login from "./paginas/Login";
import Home from "./paginas/Home";
import NotFound from "./paginas/NotFound";
import DetalheManga from "./paginas/DetalheManga";
import Cabecalho from "./Componentes/Cabecalho";
import Manga from "./paginas/DetalheManga";
import Rodape from "./Componentes/Rodape.tsx";
import { UsuarioLogadoProvider } from "./contexts/contextAuth.tsx";

import { Perfil } from "./paginas/Perfil.tsx";
import MeusMangas from "./paginas/MeusMangas.tsx";
import EditarManga from "./paginas/EditarManga";
{/*import Negociar from "./paginas/Negociar.tsx";*/}
{/*import MinhasNegociacoes from "./paginas/MinhasNegociaçoes.tsx";*/}

function App() {
  return (
    <BrowserRouter>
      <UsuarioLogadoProvider>


        <Cabecalho />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Cadastro" element={<Cadastro />} />
          <Route path="/Perfil/editar" element={<Perfil />} />
          <Route path="/CadastrarManga" element={<CadastrarManga />} />
          <Route path="/mangas/:id/editar" element={<EditarManga />} />
          <Route path="/Login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/detalhes/:id" element={<DetalheManga />} />
          <Route path="/manga" element={<Manga />} />
          <Route path="/manga/:id" element={<Manga />} />
          <Route path="/MeusMangas" element={<MeusMangas />} />
         {/*} <Route path="/Negociar" element={<Negociar />} /> */}
         {/* <Route path="/MinhasNegociacoes" element={<MinhasNegociacoes />} /> */}
        </Routes>


        <Rodape />

      </UsuarioLogadoProvider>
    </BrowserRouter>
  );
}

export default App;