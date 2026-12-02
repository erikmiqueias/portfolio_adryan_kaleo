import image1 from "@/assets/gallery/image_1.jpg";
import image2 from "@/assets/gallery/image_2.jpg";
import image3 from "@/assets/gallery/image_3.jpg";
import image4 from "@/assets/gallery/image_4.jpg";
import image5 from "@/assets/gallery/image_5.jpg";
import image6 from "@/assets/gallery/image_6.jpg";

export const images = [
  {
    id: crypto.randomUUID(),
    url: image1,
    span: "lg:row-span-2",
  },
  {
    id: crypto.randomUUID(),
    url: image2,
    span: "row-span-2",
  },
  {
    id: crypto.randomUUID(),
    url: image3,
    span: "row-span-2 lg:row-span-4",
  },
  {
    id: crypto.randomUUID(),
    url: image4,
    span: "lg:row-span-4",
  },
  {
    id: crypto.randomUUID(),
    url: image5,
    span: "cols-span-2 lg:row-span-2",
  },
  {
    id: crypto.randomUUID(),
    url: image6,
    span: "lg:row-span-2",
  },
];
