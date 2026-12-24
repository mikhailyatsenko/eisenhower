interface PrintButtonProps {
  isDisabled: boolean;
}

export const PrintButton: React.FC<PrintButtonProps> = ({ isDisabled }) => (
  <button
    type="button"
    onClick={() => window.print()}
    disabled={isDisabled}
    aria-label="Print"
    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white dark:focus-visible:ring-indigo-300"
  >
    <svg
      aria-hidden
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 8V3.5h10V8" />
      <path d="M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 5 8h14a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 19 17h-2" />
      <path d="M7 13.5h10v7H7z" />
    </svg>
  </button>
);
