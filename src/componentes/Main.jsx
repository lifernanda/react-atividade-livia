import { useState } from "react";
import Card from "./Card";
import Button from "./Button";

function Main() {
  const [destaque, setDestaque] = useState(false);

  function mostrarDestaque() {
    setDestaque(!destaque);
  }

  return (
    <main className="main">
      <h1>Bem-vindo à TechConnect</h1>

      <p>
        Somos uma empresa especializada em soluções tecnológicas,
        desenvolvimento web e inovação digital.
      </p>

      <div className="cards">
       <Card
           titulo="Desenvolvimento Web"
           descricao="Sites modernos e responsivos."
           destaque={destaque}
           imagem="/imagem.gif"
        />
         
        <Card
          titulo="Aplicativos Mobile"
          descricao="Apps Android e iOS com alta performance."
          destaque={destaque}
          imagem="/teste.gif"
        />

        <Card
          titulo="Banco de Dados"
          descricao="Gerenciamento e modelagem de dados."
          destaque={destaque}
          imagem="/cinderela.gif"
        />
      </div>

      <Button
        texto="Mostrar Destaque"
        acao={mostrarDestaque}
        classe="btn-destaque"
      />
    </main>
  );
}

export default Main;