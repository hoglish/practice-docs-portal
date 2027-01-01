import styles from "../Section.module.css";
import home from "../../assets/header/userSection/home.svg";
import play from "../../assets/header/userSection/play.svg";
import docs from "../../assets/header/userSection/docs.svg";
import statement from "../../assets/header/userSection/statement.svg";
import quest from "../../assets/header/userSection/quest.svg"


export function StudentSection() {
    return (
        <div className={styles["student-section"]}>
            <div className={styles["student-section__my-practice"]}>
                <img src={home} alt="Иконка главной страницы" />
                <p className={styles["my-practice__name"]}>Моя практика</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={play} alt="Иконка начала практики" />
                <p className={styles["my-practice__name"]}>Начало практики</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={docs} alt="Иконка документов практики" />
                <p className={styles["my-practice__name"]}>Мои документы</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={statement} alt="Иконка заявления" />
                <p className={styles["my-practice__name"]}>Заявление</p>
            </div>

            <div className={styles["student-section__my-practice"]}>
                <img src={quest} alt="Иконка заявления" />
                <p className={styles["my-practice__name"]}>Вопросы по практике</p>
            </div>

        </div>
    );
}