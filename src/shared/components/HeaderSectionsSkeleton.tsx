import { Skeleton } from "@mui/material";

const HeaderSectionsSkeleton: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden px-4 md:px-10">
      <div className="relative w-full aspect-[16/9] h-[450px] md:h-[700px] max-h-[700px] rounded-2xl overflow-hidden">
        <Skeleton variant="rectangular" width="100%" height="100%" className="!absolute inset-0" />
        <div className="absolute inset-0 flex flex-col items-start justify-end text-left p-6 md:p-16 space-y-3">
          <Skeleton variant="text" width="80%" height={32} />
          <Skeleton variant="text" width="60%" height={24} />
          <Skeleton variant="text" width="40%" height={20} />
        </div>
      </div>
    </div>
  );
};

export default HeaderSectionsSkeleton;
