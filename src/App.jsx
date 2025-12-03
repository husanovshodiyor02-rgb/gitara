import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Katalog from './pages/Katalog'
import Uslugi from './pages/Uslugi';
import Onas from './pages/Onas';
import Dastavka from './pages/Dastavka';
import Otzivi from './pages/Otzivi';
import Obucheni from './pages/Obucheni';
import Kontakti from './pages/Kontakti';
import Opt from "./pages/Opt";
import Layout from './layout/Layout';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Katalog />} />
        <Route path="uslugi" element={<Uslugi />} />
        <Route path="onas" element={<Onas />} />
        <Route path="dastavka" element={<Dastavka />} />
        <Route path="otzivi" element={<Otzivi />} />
        <Route path="obucheni" element={<Obucheni />} />
        <Route path="kontakti" element={<Kontakti />} />
        <Route path="opt" element={<Opt />} />
      </Route>
    </Routes>
  );
}

export default App