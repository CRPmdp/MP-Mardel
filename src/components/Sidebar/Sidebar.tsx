import { Link } from "react-router-dom";

import Icons, { type IconName } from "../Iconos/Icons";
import styles from "./Sidebar.module.css";

type MenuItem = {
  path: string;
  icon: IconName;
};

const menuItems: MenuItem[] = [
  { path: "/", icon: "mapa" },
  { path: "/denuncias", icon: "denuncias" },
  { path: "/recursos", icon: "recursos" },
  { path: "/gatillo-facil", icon: "Gatillo" },
  { path: "/menu", icon: "menu" },
];

const Sidebar = () => {
  return (
    <section id="Sidebar" className={styles.Sidebar}>
      {menuItems.map((menuItem) => (
        <Link key={menuItem.path} to={menuItem.path}>
          <Icons
            icon={menuItem.icon}
            className={styles.icon}
            iconSize="2rem"
          />
        </Link>
      ))}
    </section>
  );
};

export default Sidebar;