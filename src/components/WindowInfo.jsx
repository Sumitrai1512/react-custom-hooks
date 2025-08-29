import useWindowSize from "../hooks/useWindowSize";

export default function WindowInfo() {
  const { width, height } = useWindowSize();

  return (
    <div className="p-4 border">
      <p>Width: {width}px | Height: {height}px</p>
      <p>{width < 768 ? "📱 Mobile View" : "💻 Desktop View"}</p>
    </div>
  );
}
