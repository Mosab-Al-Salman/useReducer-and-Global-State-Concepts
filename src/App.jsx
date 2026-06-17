import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import Data from "./context/ThemeContext.jsx";
import './App.css';
import "./theme.css";

const App = () => {
  const { feild, theme, changeField, changeTheme } = useContext(Data);

  const toggleTheme = () => {
    if (theme === "dark") {
      changeTheme("light");
    } else {
      changeTheme("dark");
    }
  };

  const btnStyle = {
    padding: '10px 20px',
    fontSize: '15px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    margin: '5px'
  };

  return (
    <div className={`App ${theme}`} style={{ minHeight: '100vh' }}>
      <main style={{ padding: '20px' }}>
        
        <h2>{feild}</h2>
        
        <button style={btnStyle} onClick={changeField}>
          Change Field
        </button>

        <div style={{ marginTop: '20px' }}>
          <button className="theme" onClick={toggleTheme}>
            {theme === "dark" ? <FaRegSun /> : <FaMoon />}
          </button>
        </div>

        <Link to="/Home">
          <button style={{ ...btnStyle, marginTop: "30px" }}>Go To Home Page</button>
        </Link>

      </main>
    </div>
  );
};

export default App;