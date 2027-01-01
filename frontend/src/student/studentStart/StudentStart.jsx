import { NavLink } from "react-router-dom";
import styles from "./StudentStart.module.css";
import { useState } from "react";
import { CurrentPractice } from "../../general/currentPractice/CurrentPractice";
import { AccessDocs } from "../../general/accessDocs/AccessDocs";

export function StudentStart({practiceList,student}){
    const [organization, setOrganization] = useState("");
    const practice = {
    id: 1,
    name: "Учебная практика",
    tillDate: "5 декабря - 10 декабря 2026",
    docsAccess: 3
};
    return(
        <div className={styles["student-container"]}>
            <h1 className={styles["student-container__name"]}>Начало практики</h1>
            <h2 className={styles["student-container__desc"]}>Выберите место практики и заполняйте актуальные документы</h2>
            <form className={styles["student-container__workplace"]}>
                <h3 className={styles.workplace__name}>Выбор места практики</h3>
            <label for="organization-label">Организация</label>

        <select className={styles.workplace__select} id="organization-label" name="organization" onChange={(event) => setOrganization(event.target.value)}>
        <option value="" disabled>Выберите организацию</option>
        {practiceList.map((practice) => (
    <option key={practice.id} value={practice.id}>
        {practice.name}
    </option>
        ))}
            <option value="other">Другая организация</option>
            </select>
            {organization === "other" && (
                <>
                <a className={styles.workspace__link}>Скачать шаблон на подачу заявления на свое предприятие</a>
                <label for="docs">Загрузите заполненное заявление</label>
                <input type="file" id = "docs" accept=".pdf,.doc,.docx" required></input>

                </>
            ) }
            <NavLink className={styles.workspace__link}>Техника безопасности</NavLink>
            <NavLink className={styles.workspace__link}>Политика использования электронной подписи</NavLink>
                <div className={styles.workplace__accept}>
                <input id="security" type="checkbox" className= {styles.accept__checkbox} required></input>
                                    <label for="security">Я ознакомлен с техникой безопасности</label>

                </div>
                
                <div className={styles.workplace__accept}>
                <input className= {styles.accept__checkbox} id="security" type="checkbox" required></input>
                                    <label for="security">Я подтверждаю выбор предприятия электронной подписью</label>

                </div>

                
            
            <button className={styles.workplace__submitbtn} type="submit">Подтвердить выбор</button>
            
            </form>

            <div className={styles["student-container__current-practice"]}>
                <CurrentPractice practice= {practice} student = {student} ></CurrentPractice>
                <AccessDocs practice={practice}></AccessDocs>
            </div>
        </div>

        
    );
}