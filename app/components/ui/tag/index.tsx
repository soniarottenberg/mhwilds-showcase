import classNames from "classnames";
import { TagProps } from "./props";

const Tag = ({ children, color }: TagProps) => {
  return (
    <div className={classNames("flex items-center gap-2 rounded-full p-2 h-8 min-w-fit", color ?? "bg-gray-100")}>
      {children}
    </div>
  );
};

export default Tag;
