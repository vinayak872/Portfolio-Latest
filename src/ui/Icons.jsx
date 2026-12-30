export function Arrow({ angle = 0, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      style={{ transform: 'rotate(' + angle + 'deg)' }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  )
}

export function Github() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .7a11.6 11.6 0 0 0-3.7 22.6c.58.1.8-.25.8-.56v-2.23c-3.25.7-3.94-1.38-3.94-1.38-.52-1.34-1.3-1.7-1.3-1.7-1.04-.73.08-.72.08-.72 1.16.09 1.78 1.2 1.78 1.2 1.05 1.79 2.74 1.27 3.41.97.1-.76.41-1.27.74-1.56-2.58-.3-5.3-1.3-5.3-5.77 0-1.27.45-2.32 1.2-3.14-.12-.3-.52-1.49.12-3.1 0 0 .98-.32 3.2 1.19a11.17 11.17 0 0 1 5.84 0c2.22-1.51 3.2-1.19 3.2-1.19.64 1.61.24 2.8.12 3.1.75.82 1.2 1.87 1.2 3.14 0 4.48-2.72 5.46-5.31 5.76.42.36.79 1.07.79 2.16v3.27c0 .32.22.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
    </svg>
  )
}

export function Spark() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 0C11.3 7.8 12.2 8.7 20 10 12.2 11.3 11.3 12.2 10 20 8.7 12.2 7.8 11.3 0 10 7.8 8.7 8.7 7.8 10 0" />
    </svg>
  )
}
