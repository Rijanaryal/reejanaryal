import { useId } from "react";

export default function Wordmark({ stacked = false }: { stacked?: boolean }) {
  const id = useId();
  return (
    <svg viewBox={stacked ? "-12 0 420 178" : "-12 0 874 80"} role="img" aria-label="Rijan Aryal">
      <defs>
        <linearGradient id={id} x2="0" y2="100%">
          <stop stopColor="#fffbff" />
          <stop offset=".5" stopColor="#f5eaff" />
          <stop offset="1" stopColor="#c2a4e7" />
        </linearGradient>
        <path id={id + "-r"} d="M0 80V0H63L76 13V39L63 52H52L78 80H55L20 38H55L59 34V20L55 16H17V80Z" />
        <path id={id + "-a"} d="M0 80L35 0H53L88 80H69L62 63H31L38 48H56L44 19L19 80Z" />
      </defs>
      <g fill={`url(#${id})`} transform="translate(6 0) skewX(-8.5)">
        <g transform="scale(1.076 1)">
          <use href={"#" + id + "-r"} />
          <path d="M88 0H105V80H88Z" />
          <path d="M116 52H133V60L138 65H164L169 60V16H144L157 0H186V66L172 80H130L116 66Z" />
          <use href={"#" + id + "-a"} x="192" />
          <path d="M286 80V0H304L350 53V0H367V80H350L303 26V80Z" />
        </g>
        <g transform={stacked ? "translate(-440 98)" : undefined}>
          <use href={"#" + id + "-a"} x="455" />
          <use href={"#" + id + "-r"} x="547" />
          <path d="M624 0H645L664 30L685 0H705L673 46V80H656V46Z" />
          <use href={"#" + id + "-a"} x="693" />
          <path d="M785 0H802V64H850L838 80H785Z" />
        </g>
      </g>
    </svg>
  );
}
