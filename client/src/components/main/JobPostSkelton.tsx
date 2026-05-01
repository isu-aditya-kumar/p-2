import { Skeleton } from "@nextui-org/react";

function JobPostSkelton() {
  return (
    <div className="border-1 border-gray-200 px-5 py-3 rounded-lg bg-white  flex-col flex gap-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3 w-full">
          <div className="w-12 h-12 rounded-full">
            <Skeleton className="w-12 h-12 rounded-full" />
          </div>
          <div className="flex flex-col gap-1 w-full">
            <Skeleton className="h-4 w-2/6 rounded-full" />
            <Skeleton className="h-2 w-1/6 rounded-full" />
            <Skeleton className="h-3 w-2/6 rounded-full" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <Skeleton className="h-4 w-full rounded-full" />
        <Skeleton className="h-4 w-full rounded-full" />
        <Skeleton className="h-4 w-2/3 rounded-full" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-5 w-2/12 rounded-lg" />
        <Skeleton className="h-5 w-2/12 rounded-lg" />
      </div>
      <Skeleton className="h-2 w-1/4 rounded-lg" />
      <div className="flex gap-2">
        <Skeleton className="w-24 h-24 rounded-lg" />
        <Skeleton className="w-24 h-24 rounded-lg" />
        <Skeleton className="w-24 h-24 rounded-lg" />
      </div>
    </div>
  );
}

export default JobPostSkelton;
