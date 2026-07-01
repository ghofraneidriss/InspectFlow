import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { clsx } from 'clsx';

const Header = ({
  title,
  showBack = false,
  onBack,
  rightElement,
  className
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <div className={clsx("sticky top-0 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between z-30 h-14", className)}>
      <div className="flex items-center min-w-[40px]">
        {showBack && (
          <button
            onClick={handleBack}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Retour"
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
          </button>
        )}
      </div>

      <h1 className="text-base font-bold text-slate-900 select-none m-0 text-center flex-1 truncate">
        {title}
      </h1>

      <div className="flex items-center justify-end min-w-[40px]">
        {rightElement || <div className="w-9" />}
      </div>
    </div>
  );
};

export default Header;
