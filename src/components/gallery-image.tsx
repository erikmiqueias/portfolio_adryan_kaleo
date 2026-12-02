import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface GalleryImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
  skeletonClassName?: string;
}

const GalleryImage = ({
  src,
  alt,
  className,
  wrapperClassName,
  skeletonClassName,
  ...props
}: GalleryImageProps) => {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    "loading",
  );

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden", wrapperClassName)}
    >
      {status !== "loaded" && (
        <Skeleton
          className={cn(
            "absolute inset-0 h-full w-full bg-zinc-800/80",
            status === "error" && "animate-none bg-zinc-900",
            skeletonClassName,
          )}
        />
      )}

      {status !== "error" && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "transition-all duration-500 ease-out",
            status === "loaded" ? "opacity-100" : "opacity-0",
            className,
          )}
          {...props}
        />
      )}
    </div>
  );
};

export default GalleryImage;
