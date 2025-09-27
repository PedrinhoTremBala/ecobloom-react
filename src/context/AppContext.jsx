import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  user: null,
  carrinho: [],
  favoritos: [],
  isLoggedIn: false
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isLoggedIn: true
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isLoggedIn: false
      };
    
    case 'ADD_TO_CART':
      const existingItem = state.carrinho.find(item => item.nome === action.payload.nome);
      if (existingItem) {
        return {
          ...state,
          carrinho: state.carrinho.map(item =>
            item.nome === action.payload.nome
              ? { ...item, quantidade: item.quantidade + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        carrinho: [...state.carrinho, { ...action.payload, quantidade: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        carrinho: state.carrinho.filter(item => item.nome !== action.payload)
      };
    
    case 'CLEAR_CART':
      return {
        ...state,
        carrinho: []
      };
    
    case 'TOGGLE_FAVORITE':
      const isFavorite = state.favoritos.some(item => item.nome === action.payload.nome);
      if (isFavorite) {
        return {
          ...state,
          favoritos: state.favoritos.filter(item => item.nome !== action.payload.nome)
        };
      }
      return {
        ...state,
        favoritos: [...state.favoritos, action.payload]
      };
    
    case 'LOAD_FROM_STORAGE':
      return {
        ...state,
        ...action.payload
      };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const savedUser = localStorage.getItem('usuarioLogado');
    const savedCarrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
    const savedFavoritos = JSON.parse(localStorage.getItem('favoritos') || '[]');
    
    dispatch({
      type: 'LOAD_FROM_STORAGE',
      payload: {
        user: savedUser,
        isLoggedIn: !!savedUser,
        carrinho: savedCarrinho,
        favoritos: savedFavoritos
      }
    });
  }, []);

  useEffect(() => {
    if (state.user) {
      localStorage.setItem('usuarioLogado', state.user);
    } else {
      localStorage.removeItem('usuarioLogado');
    }
  }, [state.user]);

  useEffect(() => {
    localStorage.setItem('carrinho', JSON.stringify(state.carrinho));
  }, [state.carrinho]);

  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(state.favoritos));
  }, [state.favoritos]);

  const login = (email, senha) => {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);
    
    if (usuario) {
      dispatch({ type: 'LOGIN', payload: email });
      return true;
    }
    return false;
  };

  const cadastro = (email, senha) => {
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    
    if (usuarios.some(u => u.email === email)) {
      return false;
    }
    
    usuarios.push({ email, senha });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    return true;
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const addToCart = (produto) => {
    dispatch({ type: 'ADD_TO_CART', payload: produto });
  };

  const removeFromCart = (nome) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: nome });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const toggleFavorite = (produto) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: produto });
  };

  const value = {
    ...state,
    login,
    cadastro,
    logout,
    addToCart,
    removeFromCart,
    clearCart,
    toggleFavorite
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de AppProvider');
  }
  return context;
};