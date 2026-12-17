import { Container, Button } from "react-bootstrap";
import { Card } from "../components/Card";
import { TeamsTable } from "../components/TeamsTable";

export const Overview = () => {
    return (
        <>
            <Container fluid className="d-flex align-baseline gap-2 p-2">
                <h4 className="m-0 fw-semibold">Visão Geral da Sessão</h4>
                <Button variant="success" className="btn-sm ms-auto">Abrir Sessão</Button>
                <Button variant="primary" size="sm">Simular Rodada 1</Button>
                <Button variant="outline-danger" size="sm"><i className="bi bi-trash me-2"></i>Resetar dados</Button>
            </Container>
            <Container fluid className="p-2 gap-3 d-flex">
                <Card
                    label="Status da Sessão"
                    value={
                        <span className="d-flex align-items-center gap-2">
                            <span className="status-dot" aria-hidden="true"></span>
                            Aberta
                        </span>
                    }
                />
                <Card label="Rodada atual" value="1 de 8" />
                <Card label="Tipo de demanda" value="Sazonal" />
                <Card label="Equipes prontas" value="2 de 3" />
            </Container>
            <Container fluid className="p-2">
                <TeamsTable teams={[
                    { nome: "Equipe 1", membros: ["Alice", "Bob"], plano: true, envio: new Date() },
                    { nome: "Equipe 2", membros: ["Charlie", "David"], plano: false, envio: null },
                    { nome: "Equipe 3", membros: ["Eve", "Frank"], plano: true, envio: new Date() },
                ]} />
            </Container>
        </>
    )
}