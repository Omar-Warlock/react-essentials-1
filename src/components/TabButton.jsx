export default function TabButton({ children, onSelect, isSelected }) {
  const clickHandler = function () {
    console.log(`hello world! from `);
  };
  return (
    <li>
      <button
        className={isSelected === true ? "active" : ""}
        onClick={onSelect}
      >
        {children}
      </button>
    </li>
  );
}
