import Button from "./Button";

function Header() {
  function entrarSistema() {
    alert("Você entrou no sistema");
  }

  return (
    <header className="header">
      <h2>TechConnect</h2>

      <nav>
        <a href="#">Home</a>
        <a href="#">Serviços</a>
        <a href="#">Contato</a>
      </nav>

      <Button
        texto="Entrar"
        acao={entrarSistema}
        classe="btn-entrar"
      />
    </header>
  );
}

export default Header;