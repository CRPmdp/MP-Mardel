import { Link, useLocation } from "react-router-dom";

import Icons, { type IconName } from "../Iconos/Icons";
import styles from "./Sidebar.module.css";

type MenuItem = {
  path: string;
  icon: IconName;
  label: string;
};

const menuItems: MenuItem[] = [
  { path: "/", icon: "mapa", label: "Mapa" },
  { path: "/denuncias", icon: "denuncias", label: "Denuncias" },
  { path: "/recursos", icon: "recursos", label: "Recursos" },
  { path: "/letalidad", icon: "Gatillo", label: "Letalidad" },
  { path: "/menu", icon: "menu", label: "Menú" },
];

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <nav
      id="Sidebar"
      aria-label="Navegación principal"
      className={styles.Sidebar}
    >
      {menuItems.map((menuItem) => {
        const isActive =
          menuItem.path === "/"
            ? pathname === "/"
            : pathname.startsWith(menuItem.path);

        return (
          <Link
            key={menuItem.path}
            to={menuItem.path}
            aria-label={menuItem.label}
            aria-current={isActive ? "page" : undefined}
            title={menuItem.label}
            className={`${styles.Button} ${isActive ? styles.isActive : ""}`}
          >
            <Icons
              icon={menuItem.icon}
              className={styles.icon}
              iconSize="1.75rem"
            />
            <span className={styles.label}>{menuItem.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default Sidebar;