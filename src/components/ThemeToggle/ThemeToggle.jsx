import "./ThemeToggle.css";

const ThemeToggle = ({ onToggleTheme }) => {
  return (
    <div className="header-right">

      <span className="toggle-text">
        Dark Mode
      </span>

      <span className="toggle_box">

        <button
          className="toggleButton"
          onClick={onToggleTheme}
        >
        </button>

      </span>

    </div>
  );
};

export default ThemeToggle;