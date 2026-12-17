import { Dropdown } from "react-bootstrap"
import { useState } from "react"
import "./DropdownMenu.css"

interface Props{
    opcoes: string[] | number[]
    className?: string
    placeholder?: string
    variant?: string
    size?: "sm" | "lg"
    onChange?: (valor: string) => void
}

export const DropdownMenu = ({opcoes, className, placeholder, variant, size, onChange}: Props) => {
    const [opcao, setOpcao] = useState<string | number |null>(placeholder || opcoes[0])
    const menuSizeClass = size ? `dropdown-menu-${size}` : undefined

    const handleSelect = (eventKey: string | null) =>{
        if (eventKey == null) return
        setOpcao(eventKey)
        onChange?.(eventKey)
    }

    return (
        <Dropdown className={className} onSelect={handleSelect}>
            <Dropdown.Toggle variant={variant} size={size}>
                {opcao}
            </Dropdown.Toggle>
            <Dropdown.Menu className={menuSizeClass}>
                {opcoes.map(o => <Dropdown.Item key={o} eventKey={o}>{o}</Dropdown.Item>)}
            </Dropdown.Menu>
        </Dropdown>
    )
}