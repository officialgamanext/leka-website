"use client";

import React from "react";
import { useDemoModal } from "./DemoModalContext";

interface Props {
  serviceName?: string;
  className?: string;
  children: React.ReactNode;
}

export default function BookDemoTrigger({ serviceName, className, children }: Props) {
  const { openModal } = useDemoModal();
  
  return (
    <button 
      type="button"
      onClick={(e) => {
        e.preventDefault();
        openModal(serviceName);
      }}
      className={className}
      style={{ 
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
        textDecoration: 'none',
        fontFamily: 'inherit',
        fontSize: 'inherit'
      }}
    >
      {children}
    </button>
  );
}
