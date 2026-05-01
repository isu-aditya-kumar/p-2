import React from "react";

function SeeMore({ paragraph, max }: { paragraph: string; max: number }) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  if(paragraph.length <= max) return <>{paragraph}</>;
  return (
    <>
      {isExpanded ? <>{paragraph}</> : <>{paragraph.slice(0, max)}...</>}
      <span
        className="text-gray-800 font-semibold cursor-pointer"
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        {isExpanded ? " Show Less" : " Show More"}
      </span>
    </>
  );
}

export default SeeMore;
