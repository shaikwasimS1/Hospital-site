const Button = ({ text, className, icon, onClick }) => {
  return (
    <button onClick={onClick} className={className}>
      {text}
      {icon}
    </button>
  );
};

export default Button;