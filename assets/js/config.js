/* Mita Pay Tailwind Configuration */
window.tailwindConfig = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "on-primary-container": "#8388cd",
                "secondary-container": "#feae2c",
                "on-secondary-container": "#6b4500",
                "on-tertiary-fixed": "#191c1e",
                "on-background": "#1b1b20",
                "primary-fixed": "#e0e0ff",
                "inverse-on-surface": "#f3eff6",
                "inverse-primary": "#bec2ff",
                "surface-container-low": "#f6f2f9",
                "surface-container": "#f0edf3",
                "primary-fixed-dim": "#bec2ff",
                "tertiary": "#0f1315",
                "on-tertiary-container": "#8b8e91",
                "on-secondary-fixed-variant": "#633f00",
                "on-primary-fixed": "#0d1253",
                "on-secondary": "#ffffff",
                "secondary-fixed-dim": "#ffb955",
                "primary": "#02044b",
                "outline": "#777681",
                "on-surface": "#1b1b20",
                "surface-variant": "#e4e1e7",
                "outline-variant": "#c7c5d1",
                "surface-container-high": "#eae7ed",
                "secondary": "#835500",
                "surface-bright": "#fbf8fe",
                "tertiary-fixed": "#e0e3e6",
                "surface-container-highest": "#e4e1e7",
                "surface-container-lowest": "#ffffff",
                "secondary-fixed": "#ffddb4",
                "background": "#fbf8fe",
                "on-primary": "#ffffff",
                "surface-tint": "#535999",
                "primary-container": "#1a1f5e",
                "on-secondary-fixed": "#291800",
                "on-error": "#ffffff",
                "on-surface-variant": "#464650",
                "tertiary-container": "#24272a",
                "on-primary-fixed-variant": "#3b4180",
                "on-tertiary-fixed-variant": "#44474a",
                "error": "#ba1a1a",
                "on-error-container": "#93000a",
                "inverse-surface": "#303035",
                "error-container": "#ffdad6",
                "surface-dim": "#dcd9df",
                "surface": "#fbf8fe",
                "on-tertiary": "#ffffff",
                "tertiary-fixed-dim": "#c4c7ca"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "full": "9999px"
            },
            "spacing": {
                "stack-sm": "8px",
                "gutter": "16px",
                "stack-md": "16px",
                "stack-lg": "24px",
                "container-margin": "20px",
                "section-padding": "32px",
                "safe": "env(safe-area-inset-bottom)"
            },
            "fontFamily": {
                "headline-md": ["Hanken Grotesk"],
                "display-lg": ["Hanken Grotesk"],
                "button": ["Hanken Grotesk"],
                "label-md": ["Hanken Grotesk"],
                "body-md": ["Hanken Grotesk"],
                "headline-sm": ["Hanken Grotesk"],
                "body-lg": ["Hanken Grotesk"]
            },
            "fontSize": {
                "headline-md": ["24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" }],
                "display-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                "button": ["16px", { "lineHeight": "20px", "fontWeight": "600" }],
                "label-md": ["12px", { "lineHeight": "16px", "letterSpacing": "0.02em", "fontWeight": "500" }],
                "body-md": ["14px", { "lineHeight": "20px", "fontWeight": "400" }],
                "headline-sm": ["20px", { "lineHeight": "28px", "fontWeight": "600" }],
                "body-lg": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
            }
        }
    }
};

// Apply config to tailwind
if (window.tailwind) {
    tailwind.config = window.tailwindConfig;
}
