import { Outlet } from "react-router-dom"
import { Sidebar } from "./Sidebar"

export const Layout = () => {
    return (
        <div className="d-flex">
            <Sidebar />
            <main className="flex-grow-1 p-3">
                <Outlet />
            </main>
        </div>
    )
}