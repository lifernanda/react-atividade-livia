function Card({ titulo, descricao, destaque, imagem }) {
  return (
    <div className={destaque ? "card destaque" : "card"}>

      <img src={imagem} alt={titulo} className="img-card" />

      <h3>{titulo}</h3>

      <p>{descricao}</p>

    </div>
  );
}

export default Card;