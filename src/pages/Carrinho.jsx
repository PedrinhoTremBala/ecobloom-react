import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Carrinho.css';

export default function Carrinho() {
  const { carrinho, removeFromCart, clearCart } = useApp();
  const navigate = useNavigate();

  const calcularTotal = () => {
    return carrinho.reduce((total, item) => {
      const preco = parseFloat(item.preco.replace('R$ ', '').replace(',', '.'));
      return total + (preco * item.quantidade);
    }, 0).toFixed(2).replace('.', ',');
  };

  const handleFinalizarCompra = () => {
    if (carrinho.length === 0) {
      alert('Seu carrinho está vazio!');
      return;
    }
    
    if (confirm('Deseja confirmar o pagamento?')) {
      clearCart();
      navigate('/pagamento');
    }
  };

  return (
    <div className="carrinho-page">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="brand-link">
            <img src="/img/logo1.png" alt="EcoBloom" className="brand-logo" />
            <div className="brand-text">
              <h1>EcoBloom</h1>
              <small>Produtos naturais & sustentáveis</small>
            </div>
          </Link>
          <Link to="/" className="btn-small">
            Voltar para o Menu
          </Link>
        </div>
      </header>

      <main className="cart-container container">
        <h2>Meu Carrinho</h2>
        
        {carrinho.length === 0 ? (
          <div className="empty-cart">
            <p>Seu carrinho está vazio</p>
            <Link to="/" className="btn-primary">
              Continuar Comprando
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {carrinho.map((item, index) => (
                <div key={index} className="cart-item">
                  <img src={item.imagem} alt={item.nome} />
                  <div className="item-info">
                    <h4>{item.nome}</h4>
                    <p className="item-price">{item.preco}</p>
                    <p className="item-qty">Quantidade: {item.quantidade}</p>
                  </div>
                  <button 
                    className="remove-btn"
                    onClick={() => removeFromCart(item.nome)}
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>
            
            <div className="cart-summary">
              <div className="total">
                <strong>Total: R$ {calcularTotal()}</strong>
              </div>
              <button 
                className="btn-primary checkout-btn"
                onClick={handleFinalizarCompra}
              >
                Finalizar Compra
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}