export default function ProductCard({ nome, preco, cor }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '1rem',
      margin: '1rem',
      background: cor
    }}>
      <h3>{nome}</h3>
      <p>R$ {preco}</p>
      <button>Comprar</button>
    </div>
  );
}