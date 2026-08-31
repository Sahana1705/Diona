/**
 * WCB Manitoba Logo Generator
 * Renders vector SVG of Workers Compensation Board of Manitoba logo
 */
function getWCBLogoSVG(width = "185", height = "65") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 85" width="${width}" height="${height}">
        <g fill="#005596">
            <!-- Left Figure (Shorter) -->
            <circle cx="106" cy="19" r="6.5" />
            <path d="M96 35 C96 26, 116 26, 116 35 L116 38 L96 38 Z" />

            <!-- Right Figure (Taller) -->
            <circle cx="122" cy="12" r="7.5" />
            <path d="M111 31 C111 20, 133 20, 133 31 L133 38 L111 38 Z" />

            <!-- WCB Main Text -->
            <text x="0" y="38" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="37" letter-spacing="-1px">WCB</text>

            <!-- Workers Compensation Line 1 -->
            <text x="0" y="54" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13.5" letter-spacing="-0.2px">Workers Compensation</text>

            <!-- Board of Manitoba Line 2 -->
            <text x="0" y="68" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="13.5" letter-spacing="-0.2px">Board of Manitoba</text>
        </g>
    </svg>`;
}
