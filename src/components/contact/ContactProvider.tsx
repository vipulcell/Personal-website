"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ContactState = {
  isOpen: boolean;
  product: string;
  nonce: number;
  open: (product?: string) => void;
  close: () => void;
};

const ContactContext = createContext<ContactState | null>(null);

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState("");
  const [nonce, setNonce] = useState(0);

  const open = useCallback((p = "") => {
    setProduct(p);
    setNonce((n) => n + 1);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, product, nonce, open, close }), [isOpen, product, nonce, open, close]);
  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside ContactProvider");
  return ctx;
}
