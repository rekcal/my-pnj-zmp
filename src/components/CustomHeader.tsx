import React from "react";
import { useNavigate } from "react-router-dom";

interface CustomHeaderProps {
  title?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export function CustomHeader({ title = "", showBack = true, rightAction }: CustomHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-4 flex items-center justify-between">
      {showBack ? (
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full active:bg-surface-container-low transition-colors"
        >
          <span className="material-symbols-outlined text-on-surface">arrow_back</span>
        </button>
      ) : (
        <div className="w-10 h-10" /> // Spacer
      )}
      
      {title && (
        <h1 className="font-headline font-bold text-xl text-on-surface">{title}</h1>
      )}

      {rightAction ? (
        <div className="w-10 h-10 flex items-center justify-center">
          {rightAction}
        </div>
      ) : (
        <div className="w-10 h-10" /> // Spacer
      )}
    </header>
  );
}
