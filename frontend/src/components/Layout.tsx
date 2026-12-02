import { Outlet } from "react-router-dom"
import { Sidebar, type NavItem } from "./Sidebar"

const navs: NavItem[] = [
    { to: "/home", icon: "bi-grid-1x2", text: "Visão Geral" },
    { to: "/grafico", icon: "bi-graph-up", text: "Demandas" },
    { to: "/equipes", icon: "bi-people", text: "Equipes" },
    { to: "/parametros", icon: "bi-sliders", text: "Parâmetros" },
    { to: "/configuracoes", icon: "bi-gear", text: "Configurações" },
]

export const Layout = () => {
    return (
        <div className="d-flex">
            <Sidebar header={{icon: null, text: "Área do moderador" }} navs={navs} />
            <main className="flex-grow-1 p-3" style={{ minHeight: "100svh" }}>
                <Outlet />
            </main>
        </div>
    )
}