// components/BlogCardSkeleton.tsx
import { Skeleton } from "@mui/material";

const BlogCardSkeleton: React.FC = () => {
  return (
    <div className="overflow-hidden group">
      <div className="overflow-hidden relative w-full aspect-[16/9] rounded-xl">
        <Skeleton variant="rectangular" width="100%" height="100%" className="!absolute inset-0 rounded-xl" />
        <div className="absolute top-4 left-4">
          <Skeleton variant="rounded" width={80} height={24} />
        </div>
      </div>

      <div className="py-2 space-y-2">
        <Skeleton variant="text" width="90%" height={24} />
        <Skeleton variant="text" width="40%" height={18} />
      </div>
    </div>
  );
};

export default BlogCardSkeleton;
