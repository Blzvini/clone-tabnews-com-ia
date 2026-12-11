"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carrega a biblioteca em um chunk separado, só no navegador, para não
// pesar no bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetes() {
  const [dimensoes, setDimensoes] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function atualizar() {
      setDimensoes({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!dimensoes) return null;

  return (
    <Confetti
      width={dimensoes.width}
      height={dimensoes.height}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
