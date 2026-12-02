import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import CustomButton from "./ui/custom-button";
import { navItems } from "@/constants/nav-items";

export const MobileMenu = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <CustomButton
        size="icon"
        variant="ghost"
        className="h-5 w-5 p-5 lg:hidden"
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
      >
        <Menu className="size-6" />
      </CustomButton>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0c0c0c]/95 px-5 py-2 text-white backdrop-blur-md lg:hidden">
            <div className="flex items-center justify-between">
              <span className="text-secondary/70 text-[11px] font-light tracking-[0.25em] uppercase">
                Menu Editorial
              </span>

              <CustomButton
                size="icon"
                variant="ghost"
                className="h-5 w-5 p-5 text-white hover:bg-transparent"
                onClick={() => setOpen(false)}
                aria-label="Fechar menu"
              >
                <X className="size-6 stroke-[1.5]" />
              </CustomButton>
            </div>

            <nav aria-label="Navegação mobile">
              <ul className="flex flex-col gap-5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="font-heading hover:text-secondary inline-block text-4xl font-normal tracking-tight transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3">
              <div className="text-secondary/80 flex items-center gap-3 text-[11px] font-medium tracking-[0.2em] uppercase">
                <a
                  href="https://www.instagram.com/adry_leo__/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Instagram
                </a>
                <span className="text-secondary/40">•</span>
                <a
                  href="mailto:contato@kaleoadryan7@gmail.com"
                  className="hover:text-white"
                >
                  E-mail
                </a>
                <span className="text-secondary/40">•</span>
                <a
                  href="https://wa.me/551195991391949"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp
                </a>
              </div>

              <p className="text-secondary/40 text-[10px] tracking-[0.22em] uppercase">
                Adryan Kaleo • Roraima
              </p>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};
