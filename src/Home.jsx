import { useContext } from "react";
import { Link } from "react-router-dom";
import Data from "./context/ThemeContext.jsx";

const Home = () => {
  const { theme } = useContext(Data);

  const backgroundColor = theme === "dark" ? "#1a1a1a" : "#fff";
  const textColor = theme === "dark" ? "#fff" : "#000";

  const containerStyle = {
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minHeight: '100vh',
    width: '100vw',
    backgroundColor: backgroundColor,
    color: textColor,
    margin: 0,
    padding: 0,
    boxSizing: 'border-box'
  };

  const btnStyle = {
    padding: '10px 24px',
    fontSize: '14px',
    backgroundColor: '#4a90e2', 
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    marginTop: '24px'
  };

  return (
    <div style={containerStyle}>
      <h1>Home Page</h1>
      <Link to="/" style={btnStyle}>Go Back</Link>
    </div>
  );
}
export default Home;