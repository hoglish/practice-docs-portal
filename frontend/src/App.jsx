import './App.css';
import { Header } from './header/Header';

function App() {
    const user = {
        firstName: "Иван",
        lastName: "Иванов",
        roleName: "студент",
    };

    return (
        <Header user={user} />
    );
}

export default App;