import type { SVGProps } from "react";

const Figma = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path fill="#F24E1E" d="M8 8h4V0H8a4 4 0 000 8z" />
    <path fill="#FF7262" d="M12 0v8h4a4 4 0 000-8h-4z" />
    <path fill="#A259FF" d="M8 16h4V8H8a4 4 0 000 8z" />
    <path fill="#1ABCFE" d="M16 16a4 4 0 100-8 4 4 0 000 8z" />
    <path fill="#0ACF83" d="M8 24a4 4 0 004-4v-4H8a4 4 0 000 8z" />
  </svg>
);

export { Figma };
