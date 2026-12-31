import styles from "./Header.module.css";
import logo from "../assets/header/logo.svg";
import notif from "../assets/header/notif.svg";
import themeIco from "../assets/header/theme.svg";
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

import { StudentSection } from "./studentSection/StudentSection";
import { ManagerSection } from "./managerSection/ManagerSection";
import { AdminSection } from "./adminSection.jsx/AdminSection";

export function Header({user}){
    let Section;

    if (user.roleName === "студент") {
        Section = StudentSection;
    } else if (user.roleName === "руководитель") {
        Section = ManagerSection;
    } else if (user.roleName === "администратор") {
        Section = AdminSection;
    }

    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "dark";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevTheme) =>
            prevTheme === "dark" ? "light" : "dark"
        );
    };

    return(
        <header className={styles.header}>
            <div className={styles.header__logo}>
                <img src={logo} alt = "Логотип IT.Team"></img>
                <p className={styles.logo__name}>IT.Team</p>
                <p className={styles.logo__description}>Электронный документооборот</p>
            </div>

            <div className={styles.header__workspace}>
                <p className={styles.workspace__name}>РАБОЧЕЕ ПРОСТРАНСТВО</p>
                <div className={styles.workspace__user}>
                    <div className={styles.user__icon}>
                        <p className={styles.icon__name}>{user.firstName[0].toUpperCase()}{user.lastName[0].toUpperCase()}</p>
                    </div>
                    <p className={styles.user__role}>{user.roleName[0].toUpperCase() + user.roleName.slice(1)}</p>
                    <p className={styles.user__name}>{user.firstName} {user.lastName}</p>
                </div>
            </div>

            <div className={styles.header__practice}>
                <p className={styles.practice__name}>ПРАКТИКА</p>
                {Section && <Section />}
            </div>

            <div className={styles.header__add}>
                <p className={styles.add__name}>ДОПОЛНИТЕЛЬНО</p>
                <NavLink to="/notifications" className={styles["add__notif"]}>
                                <img src={notif} alt="Иконка уведомления" />
                                <p className={styles.notif__name}>Уведомления</p>
                            </NavLink>
            </div>

            <div className={styles.header__footer}>
                <button
        className={styles["footer__change-theme"]}
        onClick={toggleTheme}
        type="button"
    >
        <img src={themeIco} alt="" />
        <p className={styles.notif__name}>Сменить тему</p>
    </button>
                <p className={styles.footer__desc}>IT.Москва · Колледж</p>
            </div>


        </header>

    );
}