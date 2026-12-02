import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Layout } from "../components/Layout";
import { Cadastro } from "../pages/cadastro";
import { Grafico } from "../pages/grafico";
import { Login } from "../pages/login";
import { Overview } from "../pages/overview";

export const Rotas = () => {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/cadastrar" Component={Cadastro}></Route>
        <Route path="/login" Component={Login}></Route>
        <Route element={<Layout />}>
          <Route path="/home" Component={Overview}></Route>
          <Route path="/grafico" Component={Grafico}></Route>
          <Route path="/*" element={<h5 className="mt-3">Página ainda não implementada</h5>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}