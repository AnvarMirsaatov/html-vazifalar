"use client";
import { useRef } from "react";

export default function Menu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button onClick={() => ref.current?.showModal()}>☰　Darslar</button>
      <dialog
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
        aria-label="Darslar"
      >
        <div>
          <div className="bar">
            <strong>Barcha darslar</strong>
            <button aria-label="Yopish" onClick={() => ref.current?.close()}>
              ×
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
