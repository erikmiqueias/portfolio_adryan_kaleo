const Footer = () => {
  const phoneNumber = "5595991391949";
  const preMessage =
    "Olá, Adryan! Vi seu portfólio e gostaria de conversar sobre uma possível colaboração. Você poderia me ajudar com mais informações?";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(preMessage)}`;

  return (
    <footer className="flex max-w-full flex-col items-center justify-center gap-3 py-20">
      <ul className="flex w-2xs justify-evenly">
        <li>
          <a
            className="text-secondary/80 cursor-target text-xs tracking-widest uppercase"
            href="https://www.instagram.com/adry_leo__/"
            target="_blank"
          >
            instagram
          </a>
        </li>
        <span className="my-auto text-[.5rem]">{"\u2022"}</span>
        <li>
          <a
            className="text- text-secondary/80 cursor-target text-xs tracking-widest uppercase"
            href="mailto:kaleoadryan7@gmail.com"
            target="_blank"
          >
            e-mail
          </a>
        </li>
        <span className="my-auto text-[.5rem]">{"\u2022"}</span>
        <li>
          <a
            className="text-secondary/80 cursor-target text-xs tracking-widest uppercase"
            href={whatsappUrl}
            target="_blank"
            aria-label="Clique para enviar uma mensagem no WhatsApp"
            rel="noopener noreferrer"
          >
            whatsapp
          </a>
        </li>
      </ul>
      <p className="text-secondary/80 text-[0.7rem] uppercase">
        adryan kaleo <span>{"\u2022"}</span> roraima
      </p>
      <p className="text-muted-foreground text-[0.7rem]">
        {"\u00A9"} {new Date().getFullYear()} Adryan Kaleo Fotografia. Todos os
        direitos reservados.
      </p>
    </footer>
  );
};

export default Footer;
