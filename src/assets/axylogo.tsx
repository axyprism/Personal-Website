import React from "react";

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="8 18 60 11"
      version="1.1"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      xmlSpace="preserve"
      style={{
        fillRule: "evenodd",
        clipRule: "evenodd",
        strokeMiterlimit: 2,
      }}
      {...props}
    >
      <path
        d="M10.534,28.804l-1.924,-0.004l7.251,-9.599l1.876,-0.002l7.253,9.597l-1.928,0.003l-6.262,-8.35l-6.266,8.354Z"
        style={{ fill: "currentColor" }}
      />
      <path
        d="M30.146,28.804l-2.576,-0.003l14.28,-9.602l2.58,0.001l-14.284,9.604Z"
        style={{ fill: "currentColor" }}
      />
      <path
        d="M41.846,28.798l-14.275,-9.595l2.58,-0.005l14.28,9.601l-2.584,-0.001Z"
        style={{ fill: "currentColor" }}
      />
      <path
        d="M54.784,24.624l-8.014,-5.422l2.583,-0.001l5.847,3.898l5.847,-3.898l2.583,0.006l-8.014,5.417c-0.252,0.168 -0.58,0.168 -0.832,0Z"
        style={{ fill: "currentColor" }}
      />
      <path
        d="M49.356,28.797l-2.586,0.005l8.014,-5.426c0.344,-0.23 0.81,-0.136 1.04,0.208c0.23,0.344 0.136,0.81 -0.208,1.04l-6.26,4.173Z"
        style={{ fill: "currentColor" }}
      />
      <path
        d="M13.2,24.75c-0.414,0 -0.75,-0.336 -0.75,-0.75c-0,-0.414 0.336,-0.75 0.75,-0.75l7.2,0c0.414,0 0.75,0.336 0.75,0.75c-0,0.414 -0.336,0.75 -0.75,0.75l-7.2,0Z"
        style={{ fill: "currentColor" }}
      />
    </svg>
  );
}
