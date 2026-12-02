import { Container, Button, Card } from "react-bootstrap";

export const Overview = () => {
    return (
        <>
            <Container fluid className="d-flex align-baseline gap-2 p-2">
                <h4 className="m-0 fw-semibold">Visão Geral da Sessão</h4>
                <Button variant="success" className="btn-sm ms-auto">Abrir Sessão</Button>
                <Button variant="primary" size="sm">Simular Rodada 1</Button>
                <Button variant="outline-danger" size="sm"><i className="bi bi-trash me-2"></i>Resetar dados</Button>
            </Container>
            <Container fluid className="p-2">
                <Card className="p-2">
                    <Card.Title className="fw-semibold">Rodada Atual</Card.Title>
                    <Card.Text>
                        <span className="fw-semibold">Rodada 1</span> - 10/06/2024 14:30
                    </Card.Text>
                </Card>
            </Container>
        </>
    )
}