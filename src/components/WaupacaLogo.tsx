interface WaupacaMarkProps {
  className?: string;
  onDark?: boolean;
}

/**
 * Official Waupaca Foundry emblem vector paths sourced from waupacafoundry.com (WF-logo.svg).
 */
export function WaupacaMark({
  className = "h-9 w-auto",
  onDark = false,
}: WaupacaMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 276 244"
      className={className}
      aria-hidden="true"
    >
      {onDark && (
        <polygon
          fill="#FFFFFF"
          points="37.55,0 238.79,0 275.76,33.53 275.76,210.99 239.54,242.98 37.15,242.98 0.25,210.99 0.25,33.6"
        />
      )}
      <path
        fill="#007DC3"
        d="M58.68,62.34l26.97,85.13c.79,2.49,4.29,13.69,17.23,9.59,12.95-4.1,10.33-13.79,9.05-17.81-2.05-6.47-24.7-76.83-24.7-76.83l-.03-.07h52.6l.03,81.35c0,2.61-.05,14.35,13.54,14.35s14.01-10.03,14.01-14.25c0-6.79-.12-81.46-.12-81.46h108.5s.01-28.81.01-28.81L238.79,0H37.55L.25,33.6v28.74h58.42Z"
      />
      <path
        fill="#00447C"
        d="M211.64,81.81c-5.96,0-10.8,4.88-10.8,10.85l-.02,75.54c0,5.96-4.83,10.8-10.8,10.8l-120.94.06c-12.45,0-16.22-13.21-16.22-13.21l-27.52-84.03H.25S.25,210.99.25,210.99l36.9,31.99h202.39l36.21-31.99V81.81h-64.11ZM238.27,146.16c-12.63,0-22.85-10.01-22.85-22.36s10.23-22.36,22.85-22.36,22.86,10.01,22.86,22.36-10.23,22.36-22.86,22.36Z"
      />
    </svg>
  );
}
