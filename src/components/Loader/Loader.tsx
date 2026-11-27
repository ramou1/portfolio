"use client";

import React from "react";
import styles from "./Loader.module.css";
import { useI18n } from "@/i18n/LocaleProvider";

const Loader: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className={styles.overlay} role="status" aria-live="polite" aria-label={t.loadingPage}>
      <div className={styles.dots}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>
    </div>
  );
};

export default Loader;
