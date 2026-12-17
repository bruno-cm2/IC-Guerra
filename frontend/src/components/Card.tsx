import type { ReactNode } from "react";
import { Card as BootstrapCard } from "react-bootstrap";
import "./Card.css";

type Props = {
    label: string;
    value: ReactNode;
};

export const Card = ({ label, value }: Props) => (
    <BootstrapCard className="overview-card">
        <BootstrapCard.Body className="p-2 px-3">
            <span className="overview-card-label">{label}</span>
            <BootstrapCard.Title className="overview-card-value">
                {value}
            </BootstrapCard.Title>
        </BootstrapCard.Body>
    </BootstrapCard>
);
