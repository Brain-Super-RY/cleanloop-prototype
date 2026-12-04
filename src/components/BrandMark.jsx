export function BrandMark({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#047857" />
      <path
        d="M27.5 16.5C26.2 13.2 23 11 19.5 11C14.8 11 11 14.8 11 19.5C11 24.2 14.8 28 19.5 28C23.1 28 26.2 25.8 27.4 22.6"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24.5 16.8H28.5V12.8"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 16C19.5 16 17 18.9 17 20.6C17 22 18.1 23 19.5 23C20.9 23 22 22 22 20.6C22 18.9 19.5 16 19.5 16Z"
        fill="white"
      />
    </svg>
  )
}
