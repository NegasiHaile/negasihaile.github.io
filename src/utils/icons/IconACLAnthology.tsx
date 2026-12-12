import { IconProps } from "@/types";

/** ACL logo mark (red block "acl"), for the ACL Anthology author page link. */
const IconACLAnthology = ({ className }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className || "size-6"}
      role="img"
      aria-label="ACL Anthology"
      viewBox="0 -25 100 100"
      fill="#ED1C24"
    >
      {/* "a/c": top bar and left stem */}
      <rect x="0" y="8" width="55" height="14" />
      <rect x="0" y="8" width="22" height="42" />
      {/* "l": tall stem */}
      <rect x="65" y="0" width="17" height="50" />
      {/* base bar running under all letters */}
      <rect x="0" y="31" width="100" height="19" />
    </svg>
  );
};

export default IconACLAnthology;
