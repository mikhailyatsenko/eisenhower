export const SHEET_ID = 'print-sheet';

/**
 * In the document only together with the sheet, so the text pages print as
 * usual. Nothing but the sheet is printed: dialogs and the deadline strip are
 * children of <body> too. The page is white in the dark theme and isn't cut
 * by an open dialog's scroll lock.
 */
export const PRINT_CSS = `
@page {
  size: landscape;
  margin: 10mm;
}
@media print {
  html, body {
    display: block !important;
    min-height: 0 !important;
    overflow: visible !important;
    background: #fff !important;
  }
  body > :not(#${SHEET_ID}) {
    display: none !important;
  }
}
`;
