import Container from "@/layout/container";
import { ArrowDown, ArrowRight, Dot } from "lucide-react";
import CustomButton from "./ui/custom-button";
import { Separator } from "./ui/separator";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-dvh items-center justify-center">
      <div className="absolute inset-0 z-0 h-full bg-[url('./assets/hero/hero_image.jpeg')] mask-[linear-gradient(to_bottom,black_80%,transparent_100%)] bg-cover bg-center bg-no-repeat opacity-20 lg:bg-[url('./assets/hero/hero_image_desktop.jpg')] lg:bg-cover lg:bg-bottom lg:opacity-10" />
      <Container className="w-full">
        <div className="animate-in slide-in-from-top flex w-full flex-col gap-3 pb-15 duration-700 not-lg:hidden">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-background flex items-center text-xs uppercase">
                <span className="animate-ping">
                  <Dot size={45} />
                </span>
                portfólio fotográfico
                <span>
                  <Dot size={15} />
                </span>
                {new Date().getFullYear()}
              </p>
              <div className="flex text-xs uppercase">
                <p>boa vista</p>
                <Dot size={15} />
                <p>roraima</p>
              </div>
            </div>
          </div>
          <Separator className="bg-secondary/30 not-lg:hidden" />
        </div>
        <div className="relative z-10 space-y-5 lg:max-w-4xl lg:space-y-8">
          <h1 className="font-heading animate-in slide-in-from-left text-4xl leading-[1.05] font-medium tracking-tighter duration-700 sm:text-4xl md:text-5xl lg:text-7xl">
            Capturando a Essência Invisível Através da Luz
          </h1>
          <p className="text-muted-foreground animate-in slide-in-from-right max-w-xl font-sans text-sm leading-relaxed font-light tracking-normal duration-700 md:text-lg lg:text-lg">
            A intensidade do esporte, a energia das pistas e a emoção dos
            grandes eventos. Fotografia com olhar apurado e narrativa autêntica
            em Boa Vista.
          </p>

          <div className="animate-in slide-in-from-bottom w-full gap-3 space-y-2 duration-700 lg:flex lg:w-xs lg:flex-row">
            <CustomButton
              variant={"secondary"}
              className="flex"
              render={
                <a href="#gallery" className="justify-self-start uppercase">
                  ver galeria
                  <ArrowDown className="animate-bounce" />
                </a>
              }
            ></CustomButton>
            <CustomButton
              variant={"default"}
              className=""
              render={
                <a href="#about" className="uppercase">
                  sobre mim
                  <ArrowRight />
                </a>
              }
            ></CustomButton>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
