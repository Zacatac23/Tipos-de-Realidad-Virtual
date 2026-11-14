import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./theme.css";
import NavBar from "./NavBar";
import TiposRealidadVirtual from "./TiposRealidadVirtual";
import EticaRealidadVirtual from "./EticaRealidadVirtual";
import UsosRealidadVirtual from "./UsosRealidadVirtual";
import InmersionSentidos from "./InmersionSentidos";
import NivelesInmersion from "./NivelesInmersion";

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Navigate to="/tipos" replace />} />
        <Route path="/tipos" element={<TiposRealidadVirtual />} />
        <Route path="/usos" element={<UsosRealidadVirtual />} />
        <Route path="/sentidos" element={<InmersionSentidos />} />
        <Route path="/niveles" element={<NivelesInmersion />} />
        <Route path="/etica" element={<EticaRealidadVirtual />} />
      </Routes>
    </BrowserRouter>
  );
}