import styles from "./AdminSection.module.css";
import home from "../../assets/header/userSection/home.svg";
import play from "../../assets/header/userSection/play.svg";
import docs from "../../assets/header/userSection/docs.svg";
import manager from "../../assets/header/userSection/manager.svg";
import hub from "../../assets/header/userSection/hub.svg";



export function AdminSection() {
    return (
        <div className={styles["student-section"]}>
            <div className={styles["student-section__my-practice"]}>
                <img src={home} alt="Иконка главной страницы" />
                <p className={styles["my-practice__name"]}>Обзор</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={play} alt="Иконка начала практики" />
                <p className={styles["my-practice__name"]}>Работа с прак-ми</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={docs} alt="Иконка документов практики" />
                <p className={styles["my-practice__name"]}>Документы студентов</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={manager} alt="Иконка документов практики" />
                <p className={styles["my-practice__name"]}>Руководители практик</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={hub} alt="Иконка документов практики" />
                <p className={styles["my-practice__name"]}>Архив практик</p>
            </div>


        </div>
    );
}