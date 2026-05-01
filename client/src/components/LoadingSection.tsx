import { Spinner } from "@nextui-org/react";

function LoadingSection({ classNames }: { classNames?: string }) {
  return (
    <div
      className={"w-full h-full flex justify-center items-center " + classNames}
    >
      <Spinner />
    </div>
  );
}

export default LoadingSection;
