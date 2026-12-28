"use client";
import { useMemo, useSyncExternalStore } from "react";

// Guarda um valor no navegador e avisa quem o estiver lendo. Sem localStorage, dura só a visita.
const memoria = {};
const ouvintes = new Set();

const ler = (chave) => {
  try {
    return localStorage.getItem(chave);
  } catch {
    return memoria[chave] ?? null;
  }
};

export const lerGuardado = (chave) => {
  try {
    return JSON.parse(ler(chave));
  } catch {
    return null;
  }
};

export function gravar(chave, valor) {
  const texto = JSON.stringify(valor);
  memoria[chave] = texto;
  try {
    localStorage.setItem(chave, texto);
  } catch {}
  ouvintes.forEach((f) => f());
}

const assinar = (f) => {
  ouvintes.add(f);
  addEventListener("storage", f);
  return () => {
    ouvintes.delete(f);
    removeEventListener("storage", f);
  };
};

export function useGuardado(chave, padrao) {
  const texto = useSyncExternalStore(assinar, () => ler(chave), () => null);
  return useMemo(() => {
    try {
      const valor = texto && JSON.parse(texto);
      // o que está no navegador pode ter sido mexido: só vale objeto ou lista, como os que o site grava
      return valor && typeof valor === "object" ? valor : padrao;
    } catch {
      return padrao;
    }
  }, [texto, padrao]);
}
