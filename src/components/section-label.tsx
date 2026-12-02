import { Separator } from "./ui/separator";

interface SectionLabelProps {
  id?: string;
  sectionNumber: string;
  sectionName: string;
}

const SectionLabel = ({
  sectionNumber,
  sectionName,
  id,
}: SectionLabelProps) => {
  return (
    <div
      className="my-auto mb-2 flex items-center gap-2 text-[.6rem] lg:text-xs"
      id={id}
    >
      <Separator className="max-w-5" />
      <span>{sectionNumber}</span>
      <Separator className="max-w-2" />
      <span className="tracking-wider uppercase">{sectionName}</span>
    </div>
  );
};

export default SectionLabel;
