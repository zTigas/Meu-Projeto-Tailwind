export function Button({ children, variant = "primary" }) {
  const baseStyles = "px-6 py-2 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-md text-sm";
  
  const variants = {
    primary: "bg-brand-button text-white hover:brightness-110",
    secondary: "bg-transparent border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white",
    danger: "bg-red-500 text-white hover:bg-red-600"
  };

  return <button className={`${baseStyles} ${variants[variant]}`}>{children}</button>;
}