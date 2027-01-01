import styles from './App.module.css';
import { Header } from './header/Header';
import { Nav } from './nav/Nav';
import { useState } from "react";
import { StudentStart } from './student/studentStart/StudentStart';

function App() {
    const user = {
        firstName: "Иван",
        lastName: "Иванов",
        roleName: "студент",
        group:"ЭФБО-14-25"
    };

    const practiceList = [
    { id: 1, name: "Колледж" },
    { id: 2, name: "Университет" },
    { id: 3, name: "Компания" }
];

    const [menuOpen, setMenuOpen] = useState(false);


    return (
        <div className={styles.container}>
            {menuOpen && (
                <div
                    className={styles.overlay}
                    onClick={() => setMenuOpen(false)}
                />
            )}

            <div className={menuOpen ? styles.header_open : styles.header}>
                <Header user={user} />
            </div>

            <Nav
            user={user}
            onBurgerClick={() => setMenuOpen(prev => !prev)}
            />
            <main className={styles.main}>
                <StudentStart practiceList={practiceList} student={user}></StudentStart>
            </main>
        </div>
        
    );
}

export default App;