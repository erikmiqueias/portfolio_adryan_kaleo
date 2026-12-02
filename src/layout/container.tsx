import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

const Container = ({ className, children }: ContainerProps) => {
  return (
    <div className={`max-w-7xl px-5 lg:max-w-full lg:px-20 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
