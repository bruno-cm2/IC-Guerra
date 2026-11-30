import { Button, Collapse, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import { useState } from "react";

export const Sidebar = () => {

  const [drop, setDrop] = useState(false);

  return (
    <Nav
      variant="pills"
      className={"sidebar flex-column bg-dark min-vh-100 p-3 gap-1"}
      style={{ width: "280px" }}
    >
      <span className="fs-4">Área do moderador</span>
      <hr />
      <Nav.Link as={NavLink} to="/home">
        <i className="bi bi-house-door"></i>Início
      </Nav.Link>
      <Nav.Link as={NavLink} to="/grafico">
        <i className="bi bi-bar-chart"></i>Gráficos
      </Nav.Link>
      <Nav.Link as="button" onClick={() => setDrop(!drop)} className="d-flex align-items-center">
        <i className="bi bi-people"></i>Equipes
        <i className={`bi bi-chevron-${drop ? "up" : "down"} ms-auto`}></i>
      </Nav.Link>

      <Collapse in={drop}>
        <div>
          <Nav className="flex-column gap-1 ms-3">
            <Nav.Link as={NavLink} to="/equipe1">
            <i className="bi bi-person"></i>
              Equipe 1
            </Nav.Link>
            <Nav.Link as={NavLink} to="/equipe2">
              <i className="bi bi-person"></i>
              Equipe 2
            </Nav.Link>
        </Nav>
        </div>
      </Collapse>
    </Nav>
  );
};
