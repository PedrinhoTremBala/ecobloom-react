import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({ produto }) {
  const { addToCart, toggleFavorite, favoritos } = useApp();
  const navigate = useNavigate();

  const isFavorite = favoritos.some(fav => fav.nome === produto.nome);

  const handleAddToCart = () => {
    addToCart(produto);
    alert(`"${produto.nome}" adicionado ao carrinho!`);
  };

  const handleToggleFavorite = () => {
    toggleFavorite(produto);
  };

  const handleSaibaMais = () => {
    localStorage.setItem('produtoAtual', JSON.stringify(produto));
    navigate('/saibamais');
  };

  const handleComprar = () => {
    navigate('/pagamento');
  };

  return (
    <article className="product-card">
      <div className="product-img">
        <img src={produto.imagem} alt={produto.nome} />
      </div>
      <div className="product-body">
        <h4 className="product-title">{produto.nome}</h4>
        <p className="product-price">
          {produto.preco}
          {produto.oldpreco && (
            <span className="old-price">{produto.oldpreco}</span>
          )}
        </p>
        {produto.desconto && (
          <p className="product-info">{produto.desconto} De Desconto</p>
        )}
        <div className="btn-group">
          <button className="btn-small" onClick={handleComprar}>
            Comprar
          </button>
          <button className="btn-small btn-saiba" onClick={handleSaibaMais}>
            Saiba Mais
          </button>
          <button className="btn-small" onClick={handleAddToCart}>
            Adicionar ao Carrinho
          </button>
          <button 
            className={`btn-fav ${isFavorite ? 'favorito' : ''}`}
            onClick={handleToggleFavorite}
          >
            Favoritar <span className="heart">{isFavorite ? '❤️' : '♡'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}