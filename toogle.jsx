import React, { useState } from "react";

const App = () => {
  const [darkTheme, setDarkTheme] = useState(false);

  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  const themeStyles = {
    backgroundColor: darkTheme ? "#121212" : "#fff",
    color: darkTheme ? "#fff" : "#121212",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    transition: "all 0.3s ease",
  };

  return (
    <div style={themeStyles}>
      <h1>{darkTheme ? "Dark Theme" : "Light Theme"}</h1>
      <button onClick={toggleTheme}>
        Switch to {darkTheme ? "Light" : "Dark"} Theme
      </button>
    </div>
  );
};

export default App;
