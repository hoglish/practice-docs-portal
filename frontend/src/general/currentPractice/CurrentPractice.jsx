import { NavLink } from 'react-router-dom';
import styles from './CurrentPractice.module.css';

export function CurrentPractice({practice, student}){
    return(
        <section className={styles["current-container"]}>
            <article className={styles["current-container__article"]}>Текущая практика</article>
            <article className={styles["current-container__name"]} >{practice.name}</article>
            <section className={styles["current-container__date"]}>
                <article>{student.group}</article>
                <article className={styles["date__point"]}>·</article>
                <article>{practice.tillDate}</article>
            </section>
            <NavLink className={styles["current-container__btn"]}>Продолжить практику</NavLink>
        </section>
    );
}