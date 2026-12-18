import { useCallback } from "react";
import styles from "./SubMenuPost.module.css";

const SubMenuPost = ({ title, href }) => {
  const onClick = useCallback(() => {
    const target = document.getElementById(href);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [href]);

  return (
    <button type="button" className={styles.postMenu} onClick={onClick}>
      <span className={styles.buttonTitle}>{title}</span>
    </button>
  );
};

export default SubMenuPost;
