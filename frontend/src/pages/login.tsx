import { useState } from "react";
import { LoginContainer } from "../components/LoginContainer";
import "./Login.css";

export const Login = () => {
    const [access, setAccess] = useState<"team" | "moderator">("moderator");
    const isModerator = access === "moderator";

    return (
        <main className="login-page">
            <section className="login-intro">
                <div className="login-intro-content">
                    <h1>Simulador de Gestão de Produção e Operações</h1>
                    <p className="mb-4">
                        Uma simulação de negócios acadêmica para aplicar conceitos de
                        planejamento, capacidade e decisões financeiras em tempo real.
                    </p>

                    <div className="login-steps">
                        <article className="login-step">
                            <span className="login-step-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
                            <h2>1. Cadastre sua Equipe</h2>
                            <p>Cadastre o nome do grupo e seus integrantes para iniciar a jornada.</p>
                        </article>
                        <article className="login-step">
                            <span className="login-step-icon"><i className="bi bi-sliders" aria-hidden="true"></i></span>
                            <h2>2. Planeje e Simule Rodadas</h2>
                            <p>Elabore os planos de produção e acompanhe o fechamento de cada rodada.</p>
                        </article>
                        <article className="login-step">
                            <span className="login-step-icon"><i className="bi bi-clipboard-check" aria-hidden="true"></i></span>
                            <h2>3. Analise Resultados</h2>
                            <p>Consulte relatórios de produção e financeiros para calibrar as próximas decisões.</p>
                        </article>
                    </div>
                </div>
            </section>

            <section className="login-access">
                <div className="login-access-card">
                    <div className="login-tabs" role="tablist" aria-label="Tipo de acesso">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={!isModerator}
                            className={`login-tab ${!isModerator ? "active" : ""}`}
                            onClick={() => setAccess("team")}
                        >
                            Acesso Aluno / Equipe
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={isModerator}
                            className={`login-tab ${isModerator ? "active" : ""}`}
                            onClick={() => setAccess("moderator")}
                        >
                            Acesso Moderador
                        </button>
                    </div>

                    <div role="tabpanel">
                        <LoginContainer
                            label={isModerator ? "E-mail" : "Nome da equipe"}
                            submitLabel={`Entrar como ${isModerator ? "Moderador" : "Equipe"}`}
                        />
                    </div>
                </div>
            </section>
        </main>
    );
}