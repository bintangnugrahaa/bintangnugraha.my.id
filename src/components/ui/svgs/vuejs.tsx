import type { SVGProps } from "react";

const Vuejs = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props}>
    <path fill="#41B883" d="M2 3h4l6 10.4L18 3h4L12 20.3 2 3z" />
    <path fill="#35495E" d="M6 3h3.6L12 7.2 14.4 3H18l-6 10.4L6 3z" />
  </svg>
);

export { Vuejs };
