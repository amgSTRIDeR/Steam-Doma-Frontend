import { ApolloProvider } from '@apollo/client/react';
import { ThemeProvider } from './provider/ThemeProvider';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import About from './pages/About/About';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Cart from './pages/Cart/Cart';
import GameDetails from './pages/GameDetails/GameDetails';
import Profile from './pages/Profile/Profile';
import Settings from './pages/Settings/Settings';
import Components from './pages/Components/Components';
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy';
import Login from './pages/Login/Login';
import ApiErrorHandler from './components/ApiErrorHandler/ApiErrorHandler';
import { apolloClient } from './config/apollo';

import './app.scss';

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <ThemeProvider>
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
            {/* Hidden UI components reference, not linked in navigation. TODO: admins only. */}
            <Route path="/components" element={<Components />} />
          </Route>
        </Routes>
        <ApiErrorHandler />
      </ThemeProvider>
    </ApolloProvider>
  );
}

export default App;
