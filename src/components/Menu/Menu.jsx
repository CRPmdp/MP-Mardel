import { Link } from "react-router-dom";

import Icons from "../Iconos/Icons";
import styles from "./Menu.module.css";

const menuItems = [
  { path: "/", icon: "mapa", label: "Mapa" },
  { path: "/denuncias", icon: "denuncias", label: "Denuncias" },
  { path: "/recursos", icon: "recursos", label: "Recursos" },
  { path: "/reportes", icon: "Reportes", label: "Reportes" },
  { path: "/letalidad", icon: "Gatillo", label: "Letalidad" },
  { path: "/nosotrxs", icon: "contacto", label: "Nosotrxs" },
];

const Menu = () => {
  return (
    <section className={styles.menuContainer} aria-label="Menú de herramientas">
      <nav className={styles.menu} aria-label="Secciones principales">
        {menuItems.map((menuItem) => (
          <Link
            key={menuItem.path}
            to={menuItem.path}
            className={styles.menuItem}
          >
            <span className={styles.icon}>
              <Icons icon={menuItem.icon} iconSize="3rem" />
            </span>
            <span className={styles.iconName}>{menuItem.label}</span>
          </Link>
        ))}
      </nav>
    </section>
  );
};

export default Menu;