export function BrandMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 64 64"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            <rect width="64" height="64" rx="14" fill="currentColor" className="text-primary-600" />
            <path
                d="M17 48 32 15l15 33"
                fill="none"
                stroke="white"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M23.5 36h17"
                fill="none"
                stroke="currentColor"
                strokeWidth="5.5"
                strokeLinecap="round"
                className="text-accent-300"
            />
        </svg>
    );
}
