import { createContext, useReducer, useEffect } from "react";

export const Data = createContext(null);

const savedData = JSON.parse(localStorage.getItem("myAppData")) || { 
  feild: "React.js", 
  theme: "light" 
};

const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FIELD":
      return { ...state, feild: action.newValue };
    case "SET_THEME":
      return { ...state, theme: action.newValue };
    default:
      return state;
  }
};

export function DataProvider({ children }) {
  const [firstState, dispatch] = useReducer(reducer, savedData);

  useEffect(() => {
    localStorage.setItem("myAppData", JSON.stringify(firstState));
  }, [firstState]);

  const changeField = () => {
    dispatch({ type: "CHANGE_FIELD", newValue: firstState.feild === "React.js" ? "Angular" : "React.js" });
  };

  const changeTheme = (newThemeValue) => {
    dispatch({ type: "SET_THEME", newValue: newThemeValue });
  };

  return (
    <Data.Provider value={{ ...firstState, changeField, changeTheme }}>
      {children}
    </Data.Provider>
  );
}

export default Data;