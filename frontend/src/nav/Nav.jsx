import { NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import styles from "./Nav.module.css";
import notif from "../assets/header/notif.svg";
import themeIco from "../assets/header/theme.svg";
import burger from "../assets/nav/burger.svg";


export function Nav({ user, onBurgerClick }){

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


        const location = useLocation();

        const pages = {
            "/": "Главная",
            "/practice": "Моя практика",
            "/documents": "Документы",
            "/notifications": "Уведомления",
        };

        const currentList = pages[location.pathname] || "Главная";

    return(
        <div className={styles.nav}>
            <div className={styles.nav__breadcrums}>
                <button className={styles.nav__burger} onClick={onBurgerClick} type="button" aria-label="Открыть меню">
                <img src={burger} className={styles.burger__icon} alt="" />
                </button>
            

            <NavLink to="/" className={styles.breadcrums__home}>
                IT.Team
            </NavLink>

            <p className={styles.breadcrums__home}>/</p>

            <p className={styles.breadcrums__current}>
                {currentList}
            </p>
        </div>

            <div className={styles.nav__settings}>
                <div className={styles.settings__theme}>
                    <button
                            className={styles["footer__change-theme"]}
                            onClick={toggleTheme}
                            type="button"
                        >
                            <img className={styles.nav__image} src={themeIco} alt="" />
                        </button>
                </div>

                <NavLink className={styles.settings__notif}>
                    <img className={styles.nav__image} src={notif} alt="Иконка уведомления" />
                </NavLink>

                <div className={styles.settings__user}>
            <div className={styles.user__icon}>
                                    <p className={styles.icon__name}>{user.firstName[0].toUpperCase()}{user.lastName[0].toUpperCase()}</p>
                            </div>
                </div>

            </div>
            
        </div>
    );
}