import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { Cadastro } from "../pages/cadastro";
import { Login } from "../pages/login";
import { Home } from "../pages/home";
import { Grafico } from "../pages/grafico";
import { Layout } from "../components/Layout";

export const Rotas = () => {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/cadastrar" Component={Cadastro}></Route>
        <Route path="/login" Component={Login}></Route>
        <Route element={<Layout />}>
          <Route path="/home" Component={Home}></Route>
          <Route path="/grafico" Component={Grafico}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}