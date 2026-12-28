export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 968 976"
      role="img"
      aria-label="SoftDev logo"
      className={className}
    >
      <defs>
        <linearGradient id="sd-top" gradientUnits="userSpaceOnUse" x1="260" y1="480" x2="790" y2="300">
          <stop offset="0" stopColor="#c23a16" />
          <stop offset="0.35" stopColor="#e15a24" />
          <stop offset="0.65" stopColor="#f57b32" />
          <stop offset="1" stopColor="#f99244" />
        </linearGradient>
        <linearGradient id="sd-mid" gradientUnits="userSpaceOnUse" x1="340" y1="440" x2="670" y2="640">
          <stop offset="0" stopColor="#6e1c0a" />
          <stop offset="0.35" stopColor="#b9441c" />
          <stop offset="0.7" stopColor="#f07430" />
          <stop offset="1" stopColor="#fc9a4e" />
        </linearGradient>
        <linearGradient id="sd-bot" gradientUnits="userSpaceOnUse" x1="260" y1="760" x2="790" y2="580">
          <stop offset="0" stopColor="#fa8c3c" />
          <stop offset="0.3" stopColor="#ee7430" />
          <stop offset="0.65" stopColor="#c4451c" />
          <stop offset="1" stopColor="#701808" />
        </linearGradient>
      </defs>

      <rect x="4" y="0" width="964" height="976" rx="150" fill="#270a01" />
      <path
        fill="url(#sd-mid)"
        d="M262 497 L474 397 L778 562 L571 668 Q420 590 275 510 Q264 504 262 497 Z"
      />
      <path
        fill="url(#sd-top)"
        d="M256 392 Q258 360 292 341 L575 207 Q610 192 645 208 L755 270 Q790 292 792 325 L792 466 L592 361 Q555 344 523 367 L262 497 Q256 490 256 476 Z"
      />
      <path
        fill="url(#sd-bot)"
        d="M256 599 L466 693 Q495 703 525 690 L778 562 Q792 575 792 600 L792 655 Q790 686 757 706 L492 840 Q461 854 432 840 L289 773 Q257 753 256 720 Z"
      />
    </svg>
  );
}
