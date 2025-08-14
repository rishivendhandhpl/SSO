// src/components/SuccessCheck.jsx
export default function SuccessCheck({ size = 84 }) {
  return (
    <svg
      className="success-check"
      viewBox="0 0 52 52"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <circle className="success-check__circle" cx="26" cy="26" r="25" fill="none" />
      <path className="success-check__check" fill="none" d="M14 27l7 7 16-16" />
    </svg>
  );
}
