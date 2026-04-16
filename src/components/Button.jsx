import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Button = ({ children, variant = 'primary', icon, href, to, className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-md font-sans font-semibold text-[0.95rem] transition-all duration-300 gap-2 border shadow-sm";
  
  const variants = {
    primary: "bg-[#25D366] text-white border-transparent hover:bg-[#1EAE53] hover:shadow-md",
    secondary: "bg-primary-dark text-white border-transparent hover:bg-black hover:shadow-md",
    white: "bg-white text-[#111111] border-transparent hover:bg-gray-50 hover:shadow-md"
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  const renderIcon = () => {
    if (icon === 'whatsapp') return <MessageCircle size={18} fill="#25D366" stroke="#25D366" className="mr-1" />;
    return null;
  };

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {renderIcon()}
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" {...props}>
        {renderIcon()}
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {renderIcon()}
      {children}
    </button>
  );
};

export default Button;
