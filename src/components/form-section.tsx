import Container from "@/layout/container";
import SectionLabel from "./section-label";
import { Badge } from "./ui/badge";
import { Dot } from "lucide-react";
import ContactForm from "./contact-form";

const FormSection = () => {
  return (
    <section className="py-20">
      <Container>
        <SectionLabel
          sectionName="vamos conversar"
          sectionNumber="03"
          id="contact"
        />
        <div className="justify-between gap-10 lg:flex">
          <div className="space-y-5 lg:space-y-7">
            <h2 className="font-heading text-3xl leading-[1.1] font-medium tracking-tight md:text-4xl lg:text-5xl">
              Vai realizar um evento ou prova? Vamos registrar cada detalhe.
            </h2>
            <p className="text-muted-foreground max-w-md text-sm leading-relaxed font-light tracking-normal md:text-base lg:text-xl">
              Disponível para cobertura de corridas, eventos esportivos,
              institucionais e grandes celebrações em Boa Vista.
            </p>
          </div>
          <div className="w-full space-y-5">
            <Badge className="mt-5 w-full text-xs font-light tracking-wider uppercase lg:mt-0">
              <span className="animate-ping">
                <Dot size={45} className="text-green-600" />
              </span>
              agenda aberta
            </Badge>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FormSection;
