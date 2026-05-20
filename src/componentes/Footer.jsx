import Button from "./Button";

function Footer() {

  function enviarMensagem() {
    alert("Mensagem enviada com sucesso");
  }

  return (
    <footer className="footer">
      <p>Contato: contato@techconnect.com</p>

      <p>© 2026 TechConnect - Todos os direitos reservados</p>

      <Button
        texto="Enviar Mensagem"
        acao={enviarMensagem}
        classe="btn-footer"
      />
    </footer>
  );
}

export default Footer;