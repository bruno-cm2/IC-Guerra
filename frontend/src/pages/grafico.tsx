import { Button, Card, Container, Nav } from "react-bootstrap"
import { api } from "../services/api"
import { DropdownMenu } from "../components/DropdownMenu"
import { useEffect, useState } from "react"
import { type DemandaSchema } from "../types"
import { Chart } from "../components/Chart"
import { getDemanda } from "../services/demandas";

export const Grafico = () => {

    const normalize = (str: string) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, '').toLowerCase()

    const [demanda, setDemanda] = useState<DemandaSchema | null>(null)
    const [tipos, setTipos] = useState<string[]>([])
    const [tipo, setTipo] = useState<string>()

    const handleTipo = (eventKey: string) => setTipo(normalize(eventKey))

    useEffect(() => {
        api.get<string[]>('/demandas').then((res) => {
            setTipos(res.data)
            handleTipo(res.data[0])
        })
    }, [])

    const criarDemanda = () => tipo && getDemanda(tipo, 8).then(res => setDemanda(res.data))

    if (tipo) return (
        <>
            <Container fluid className="d-flex align-baseline gap-2 p-2">
                <h4 className="m-0 fw-semibold">Histórico de Demandas</h4>
                <DropdownMenu variant="light" size="sm" className="ms-auto" opcoes={tipos} onChange={handleTipo} />
                <Button variant="success" className="btn-sm" onClick={criarDemanda}>Gerar demanda</Button>
            </Container>
            <Container fluid className="p-2">
                <Card className="w-100 p-3">
                    <Card.Title>Evolução da demanda</Card.Title>
                    <Nav variant="tabs" className="mb-3">
                        <Nav.Item>
                            
                        </Nav.Item>

                    </Nav>
                    <Chart demanda={demanda} width="100%" />
                </Card>
            </Container>
        </>
    )
} 