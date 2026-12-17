import type { LoginSchema, UsuarioSchema } from "../types"
import { api } from "./api"

export const TOKEN = "access_token"
export const REFRESH = "refresh_token"

export const isAutenticated = () => localStorage.getItem(TOKEN) !== null
export const getToken = () => localStorage.getItem(TOKEN)

export const cadastrarAPI = (usuario: UsuarioSchema) => api.post("/auth/signup", usuario)
export const loginAPI = (usuario: LoginSchema) => api.post("/auth/signin", usuario)