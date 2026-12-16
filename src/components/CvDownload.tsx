type CvDownloadProps = {
  className?: string
  labelClassName?: string
}

export function CvDownload({
  className = '',
  labelClassName = '',
}: CvDownloadProps) {
  return (
    <a
      href="/Jeff_Ozordi_Resume..pdf"
      download="Ozordi-Jefferson-Résumé.pdf"
      className={`cv-download-button ${className}`}
      aria-label="Download Ozordi Jefferson's Résumé"
    >
      <span className={labelClassName}>Résumé</span>
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        aria-hidden="true"
      >
        <path
          d="M12 3v12m0 0 5-5m-5 5-5-5M5 20h14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  )
}
