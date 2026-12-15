import { ApolloProvider } from '@apollo/client/react';
import { ThemeProvider } from './provider/ThemeProvider';
import { CartProvider } from './provider/CartProvider';
import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Layout from './components/Layout/Layout';
import About from './pages/About/About';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Cart from './pages/Cart/Cart';
import GameDetails from './pages/GameDetails/GameDetails';
import Profile from './pages/Profile/Profile';
import Settings from './pages/Settings/Settings';
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy';
import Login from './pages/Login/Login';
import ApiErrorHandler from './components/ApiErrorHandler/ApiErrorHandler';
import BackendWakeup from './components/BackendWakeup/BackendWakeup';
import { apolloClient } from './config/apollo';

import './app.scss';

const Components = import.meta.env.DEV ? lazy(() => import('./pages/Components/Components')) : null;

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ThemeProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<About />} />
              <Route path="/home" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/game/:id" element={<GameDetails />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/login" element={<Login />} />
              {Components && (
                <Route
                  path="/components"
                  element={
                    <Suspense fallback={null}>
                      <Components />
                    </Suspense>
                  }
                />
              )}
            </Route>
          </Routes>
          <ApiErrorHandler />
          <BackendWakeup />
        </CartProvider>
      </ThemeProvider>
    </ApolloProvider>
  );
}

export default App;
