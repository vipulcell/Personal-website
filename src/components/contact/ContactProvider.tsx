"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ContactState = {
  isOpen: boolean;
  product: string;
  open: (product?: string) => void;
  close: () => void;
};

const ContactContext = createContext<ContactState | null>(null);

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [product, setProduct] = useState("");

  const open = useCallback((p = "") => {
    setProduct(p);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ isOpen, product, open, close }), [isOpen, product, open, close]);
  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>;
}

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error("useContact must be used inside ContactProvider");
  return ctx;
}
