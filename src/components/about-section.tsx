import Container from "@/layout/container";
import SectionLabel from "./section-label";
import aboutImage from "@/assets/about/about_image.jpeg";
import claymationAboutImage from "@/assets/about/about_image_claymation.jpg";
import { AspectRatio } from "./ui/aspect-ratio";
import TiltedCard from "./ui/tilted-card";

const AboutSection = () => {
  return (
    <section className="py-20">
      <Container>
        <SectionLabel
          sectionName="sobre o fotógrafo"
          sectionNumber="01"
          id="about"
        />
        <div className="space-y-4 md:flex md:flex-row-reverse md:items-center md:justify-between md:gap-8 md:space-y-0 lg:gap-16">
          <div className="relative mx-auto w-full max-w-md lg:w-7/24 lg:max-w-none lg:shrink-0">
            <div className="hidden lg:absolute lg:inset-0 lg:block lg:rotate-5 lg:rounded-lg lg:bg-zinc-500/30" />
            <div className="animate-in fade-in-30 relative z-10 overflow-hidden rounded-lg">
              <AspectRatio ratio={4 / 5} className="cursor-target">
                <TiltedCard
                  imageSrc={aboutImage}
                  altText="Imagem do fotógrafo adryan kaleo segurando um câmera."
                  containerHeight={"100%"}
                  containerWidth={"100%"}
                  imageHeight={"100%"}
                  imageWidth={"100%"}
                  rotateAmplitude={10}
                  backContent={
                    <img
                      src={claymationAboutImage}
                      loading="lazy"
                      className="h-full w-full"
                      alt="Imagem do fotógrafo adryan kaleo segurando uma câmera versão claymation em massinha de modelar."
                    />
                  }
                ></TiltedCard>
              </AspectRatio>
            </div>
          </div>

          <div className="space-y-4 lg:space-y-6">
            <h2 className="font-heading text-3xl leading-[1.1] md:text-4xl lg:text-5xl">
              Mais do que registros. O instante exato onde o movimento vira
              memória.
            </h2>

            <p className="text-muted-foreground text-sm leading-relaxed font-light tracking-normal md:text-base lg:text-xl">
              Apaixonado pelo movimento e pela narrativa visual, dedico meu
              trabalho a congelar a intensidade do esporte e a emoção dos
              grandes encontros. Mais do que apenas registrar o que acontece,
              busco capturar o suor, a concentração antes da largada e a
              espontaneidade que tornam cada evento único.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed font-light tracking-normal md:text-base lg:text-xl">
              Atuando em Boa Vista e por todo o estado de Roraima, trago
              experiência na cobertura de corridas de rua, eventos escolares,
              vaquejadas e grandes feiras como a Expoferr — unindo agilidade no
              clique, leitura de luz natural e uma pós-produção limpa que
              valoriza cada detalhe.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
