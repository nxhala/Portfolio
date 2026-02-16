import React from "react";

export const Icons = {
    Figma: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M19 28.5C19 28.5 19 38 19 38C19 43.2467 14.7467 47.5 9.5 47.5C4.25329 47.5 0 43.2467 0 38C0 32.7533 4.25329 28.5 9.5 28.5H19Z" fill="#0ACF83" />
            <path d="M0 19C0 13.7533 4.25329 9.5 9.5 9.5H19V28.5H9.5C4.25329 28.5 0 24.2467 0 19Z" fill="#A259FF" />
            <path d="M19 0H28.5C33.7467 0 38 4.25329 38 9.5C38 14.7467 33.7467 19 28.5 19H19V0Z" fill="#FF7262" />
            <path d="M38 19C38 24.2467 33.7467 28.5 28.5 28.5C23.2533 28.5 19 24.2467 19 19V19C19 13.7533 23.2533 9.5 28.5 9.5C33.7467 9.5 38 13.7533 38 19Z" fill="#1ABCFE" />
            <path d="M9.5 0C4.25329 0 0 4.25329 0 9.5C0 14.7467 4.25329 19 9.5 19V19H19V0H9.5Z" fill="#F24E1E" />
        </svg>
    ),
    Notion: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M4.222 3.012h15.934a.65.65 0 0 1 .632.48l1.096 4.385a.65.65 0 0 1-.036.434l-3.321 8.54a.65.65 0 0 1-.606.415H5.456a.65.65 0 0 1-.606-.415L1.529 8.31a.65.65 0 0 1-.036-.434l1.096-4.385a.65.65 0 0 1 .632-.48z" fill="#FFF" opacity="0.1" />
            <path d="M7 6h2v12H7V6zm9.5 0h-2l-3.5 9-3.5-9h-2l4.5 11h2l4.5-11z" fill="#FFF" />
        </svg>
    ),
    Framer: (props: React.SVGProps<SVGSVGElement>) => (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M12 0L4 0V8H12V0Z" fill="#0055FF" />
            <path d="M12 8H20V16H12V8Z" fill="#00AAFF" />
            <path d="M4 8H12V16H4V8Z" fill="#0055FF" />
            <path d="M4 16H12V24L4 16Z" fill="#0055FF" />
        </svg>
    ),
};
