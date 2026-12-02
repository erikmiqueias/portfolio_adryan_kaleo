import { Separator } from "@/components/ui/separator";
import { Mail } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "@icons-pack/react-simple-icons";
import CustomButton from "@/components/ui/custom-button";
import { MobileMenu } from "@/components/mobile-menu";
import { navItems } from "@/constants/nav-items";
import { motion } from "framer-motion";

interface NavbarProps {
  activeLink: string;
  setActiveLink: (id: string) => void;
}

const Navbar = ({ activeLink, setActiveLink }: NavbarProps) => {
  const phoneNumber = "5595991391949";
  const preMessage =
    "Olá, Adryan! Vi seu portfólio e gostaria de conversar sobre uma possível colaboração. Você poderia me ajudar com mais informações?";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(preMessage)}`;

  return (
    <nav className="flex items-center justify-between">
      <div className="flex gap-2">
        <h3 className="text-xs tracking-wider uppercase">adryan kaleo</h3>
        <Separator
          orientation={"vertical"}
          className="bg-muted-foreground my-auto h-2 lg:rotate-20"
        />
        <span className="text-xs font-extralight tracking-wider uppercase">
          fotografia
        </span>
      </div>
      <MobileMenu />
      <ul className="flex w-xs items-center justify-between not-lg:hidden">
        {navItems.map((item) => {
          const isActive = activeLink === item.id;
          return (
            <li key={item.id} className="relative">
              <CustomButton
                className="text-secondary text-xs font-light tracking-wider uppercase"
                variant="link"
                onClick={() => setActiveLink(item.id)}
                render={<a href={item.href}>{item.label}</a>}
              />
              {isActive && (
                <motion.span
                  layoutId="active-li-border"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                    animation: {
                      delay: 0.2,
                    },
                  }}
                  className="pointer-events-none absolute inset-0 rounded-none border-b"
                />
              )}
            </li>
          );
        })}
      </ul>
      <ul className="flex w-fit items-center justify-between gap-5 not-lg:hidden">
        <li>
          <CustomButton
            size={"icon"}
            variant={"ghost"}
            className="rounded-full"
            render={
              <a
                href="mailto:kaleoadryan7@gmail.com"
                aria-label="Enviar e-mail"
              />
            }
          >
            <Mail className="size-4" />
          </CustomButton>
        </li>

        <li>
          <CustomButton
            size={"icon"}
            variant={"ghost"}
            className="rounded-full"
            render={
              <a
                href="https://instagram.com/adry_leo__"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              />
            }
          >
            <SiInstagram className="size-4" />
          </CustomButton>
        </li>

        <li>
          <CustomButton
            size={"icon"}
            variant={"ghost"}
            className="rounded-full"
            render={
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="WhatsApp"
              />
            }
          >
            <SiWhatsapp className="size-4" />
          </CustomButton>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
