import { Card, Table } from "react-bootstrap";
import "./TeamsTable.css";

type TeamRow = {
    nome: string;
    membros: string[];
    plano: boolean;
    envio: Date | null;
}

export const TeamsTable = ({ teams }: { teams: TeamRow[] }) => {
    return (
    <Card className="p-2">
        <Card.Title className="ms-3 m-2" style={{left: -1, position: 'relative' }}>Equipes Cadastradas</Card.Title>
        <Table hover className="teams-table mb-0">
            <thead>
                <tr>
                    <th>Nome da Equipe</th>
                    <th>Membros</th>
                    <th>Plano de Produção</th>
                    <th>Último Envio</th>
                </tr>
            </thead>
            <tbody>
                    {teams.map((team, index) => (
                        <tr key={index}>
                            <td>{team.nome}</td>
                            <td>{team.membros.join(", ")}</td>
                            <td>{team.plano ? <span className="badge border border-success border-1 rounded-4  bg-success text-success bg-opacity-25 fw-normal">Plano Enviado</span>
                            : <span className="badge border border-warning border-1 rounded-4 bg-warning bg-opacity-25 text-warning fw-normal">Pendente</span>}</td>
                            <td>{team.envio ? team.envio.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : "Nenhum"}</td>
                        </tr>
                    ))}
                </tbody>
        </Table>
    </Card>
    )
}