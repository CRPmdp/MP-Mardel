/* eslint-disable react/prop-types */
import { useState } from "react";
import styles from "./Logos.module.css";

const Logos = ({ logos = [] }) => {
  const [failedIndexes, setFailedIndexes] = useState({});

  const handleError = (index) => {
    setFailedIndexes((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <div className={styles.logosList}>
      {logos.map((logo, index) => {
        const hasError = Boolean(failedIndexes[index]);
        const label = logo.name || `Logo ${index + 1}`;

        return (
          <a
            key={logo.name ?? logo.link ?? index}
            href={logo.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            {hasError ? (
              <span className={styles.logoFallback}>{label}</span>
            ) : (
              <img
                className={styles.logos}
                src={logo.image}
                alt={label}
                onError={() => handleError(index)}
              />
            )}
          </a>
        );
      })}
    </div>
  );
};

export default Logos;