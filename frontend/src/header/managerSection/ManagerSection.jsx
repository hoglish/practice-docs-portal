import styles from "./ManagerSection.module.css";
import home from "../../assets/header/userSection/home.svg";
import play from "../../assets/header/userSection/play.svg";
import docs from "../../assets/header/userSection/docs.svg";



export function ManagerSection() {
    return (
        <div className={styles["student-section"]}>
            <div className={styles["student-section__my-practice"]}>
                <img src={home} alt="Иконка главной страницы" />
                <p className={styles["my-practice__name"]}>Обзор</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={play} alt="Иконка начала практики" />
                <p className={styles["my-practice__name"]}>Добавить шаблоны</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={docs} alt="Иконка документов практики" />
                <p className={styles["my-practice__name"]}>Документы студентов</p>
            </div>


        </div>
    );
}