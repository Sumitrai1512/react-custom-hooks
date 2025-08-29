import useLocalStorage from "../hooks/useLocalStorage";

export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  const toggleTheme = () => setTheme(prev => (prev === "light" ? "dark" : "light"));

  return (
    <div className={theme === "light" ? "bg-white text-black p-4" : "bg-black text-white p-4"}>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme} className="p-2 bg-gray-500 text-white">Toggle Theme</button>
    </div>
  );
}
