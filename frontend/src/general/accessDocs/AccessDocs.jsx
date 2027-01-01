import styles from "./AccessDocs.module.css";

export function AccessDocs({practice}){
    const progress = (practice.docsAccess / 4) * 100;
    return(
        <section className={styles["current-container"]}>
            <article className={styles["current-container__article"]}>Документы</article>
            <article className={styles["current-container__name"]} >{practice.docsAccess} / 4</article>
            <section className={styles["current-container__date"]}>Загружено документов</section>
             <div className={styles.progress}>
                <div
                    className={styles.progress__fill}
                    style={{ width: `${progress}%` }}
                />
            </div>
            <article className={styles["current-container__date"]}>Завершено {practice.docsAccess} из 4</article>
        </section>
    );
}