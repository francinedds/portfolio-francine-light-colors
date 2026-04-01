const Header = ({ onNavigate, currentIndex }) => {
  const buttons = [
    { label: "Sobre", index: 0 },
    { label: "Projetos", index: 1 },
    { label: "Contato", index: 2 },
  ];

  return (
    <header className="header flex gap-4 justify-center py-4 items-center">
      {buttons.map(({ label, index }) => (
        <button
          key={index}
          onClick={() => onNavigate(index)}
          className={`transition-colors ${
            currentIndex === index
              ? "text-[#F858E8]"
              : "text-white hover:text-[#F858E8]"
          }`}
        >
          {label}
        </button>
      ))}
    </header>
  );
};

export default Header;
