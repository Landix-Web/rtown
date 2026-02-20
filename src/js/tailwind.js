tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#D4AF37",
                "background-light": "#f8f7f6",
                "background-dark": "#0a0a0a",
                "neutral-dark": "#141414",
                "gold-muted": "#8c732a",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"],
                "serif": ["Playfair Display", "serif"],
                "body": ["Montserrat", "sans-serif"],
            },
            borderRadius: {"DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "9999px"},
        },
    },
}