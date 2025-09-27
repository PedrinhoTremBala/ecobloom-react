import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Carrinho from './pages/Carrinho';
import './App.css';

// Componente para proteger rotas que precisam de login
function ProtectedRoute({ children }) {
  const { isLoggedIn } = useApp();
  return isLoggedIn ? children : <Navigate to="/login" />;
}

// Componente para redirecionar usuários logados da página de login
function PublicRoute({ children }) {
  const { isLoggedIn } = useApp();
  return !isLoggedIn ? children : <Navigate to="/" />;
}

function AppContent() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Rotas públicas */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          
          <Route 
            path="/cadastro" 
            element={
              <PublicRoute>
                <Cadastro />
              </PublicRoute>
            } 
          />
          
          {/* Rotas protegidas */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <>
                  <Header />
                  <Home />
                </>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/carrinho" 
            element={
              <ProtectedRoute>
                <Carrinho />
              </ProtectedRoute>
            } 
          />
          
          {/* Redirecionar rotas não encontradas */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;