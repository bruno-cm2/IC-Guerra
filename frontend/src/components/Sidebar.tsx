import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export type IconText = {
  icon: string | null;
  text: string;
};

export type NavItem = IconText & {
  to: string;
};

type Props = {
  header: IconText | string;
  navs: NavItem[];
};

export const Sidebar = ({ header, navs }: Props) => {

  return (
    <Nav
      variant="pills"
      className={"sidebar flex-column min-vh-100 p-3 gap-1"}
      style={{ width: "280px" }}
    >
      <span className="fs-4 fw-semibold">
        {typeof header === "string" ? header : (
          <>
            {header.icon && <i className={`bi ${header.icon} me-2`}></i>}
            {header.text}
          </>
        )}
      </span>
      <hr />
      {navs.map(({ to, icon, text }) => (
        <Nav.Link key={to} as={NavLink} to={to}>
          <i className={`bi ${icon}`}></i>
          {text}
        </Nav.Link>
      ))}
    </Nav>
  );
};
