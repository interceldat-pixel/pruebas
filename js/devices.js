/* Ilustraciones vectoriales de los equipos.
   Si un producto tiene `img`, se usa la foto en su lugar. */
(function () {
  let uid = 0;

  function shade(hex, amt) {
    let c = hex.replace("#", "");
    if (c.length === 3) c = c.split("").map(x => x + x).join("");
    const n = parseInt(c, 16);
    const f = v => Math.max(0, Math.min(255, Math.round(v + 255 * amt)));
    const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function wallpaper(id, hex) {
    return `<linearGradient id="w${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${shade(hex, .25)}"/>
      <stop offset=".55" stop-color="${shade(hex, -.15)}"/>
      <stop offset="1" stop-color="#0b0b10"/></linearGradient>
      <radialGradient id="g${id}" cx=".3" cy=".25" r=".8">
      <stop offset="0" stop-color="#fff" stop-opacity=".55"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${shade(hex, -.12)}"/>
      <stop offset=".5" stop-color="${shade(hex, .08)}"/>
      <stop offset="1" stop-color="${shade(hex, -.18)}"/></linearGradient>`;
  }

  const draw = {
    phone(hex, id) {
      return `<svg viewBox="0 0 300 300" class="dev">
        <defs>${wallpaper(id, hex)}</defs>
        <g transform="translate(150 150) rotate(-8) translate(-150 -150)">
          <rect x="150" y="38" width="112" height="226" rx="22" fill="url(#b${id})"/>
          <rect x="160" y="50" width="48" height="58" rx="14" fill="${shade(hex, -.08)}" stroke="${shade(hex, .15)}"/>
          <circle cx="176" cy="66" r="9" fill="#151518" stroke="${shade(hex, -.25)}" stroke-width="3"/>
          <circle cx="192" cy="92" r="9" fill="#151518" stroke="${shade(hex, -.25)}" stroke-width="3"/>
          <circle cx="176" cy="92" r="3" fill="${shade(hex, .3)}"/>
        </g>
        <g transform="translate(150 150) rotate(6) translate(-150 -150)">
          <rect x="52" y="30" width="118" height="240" rx="24" fill="${shade(hex, -.25)}"/>
          <rect x="56" y="34" width="110" height="232" rx="21" fill="#0a0a0c"/>
          <rect x="61" y="39" width="100" height="222" rx="17" fill="url(#w${id})"/>
          <rect x="61" y="39" width="100" height="222" rx="17" fill="url(#g${id})"/>
          <rect x="95" y="46" width="32" height="9" rx="4.5" fill="#000"/>
          <text x="111" y="98" text-anchor="middle" font-family="Inter,system-ui" font-weight="300" font-size="30" fill="#fff" opacity=".92">9:41</text>
        </g>
      </svg>`;
    },
    tablet(hex, id) {
      return `<svg viewBox="0 0 300 300" class="dev">
        <defs>${wallpaper(id, hex)}</defs>
        <rect x="28" y="48" width="244" height="190" rx="18" fill="${shade(hex, -.05)}"/>
        <rect x="32" y="52" width="236" height="182" rx="15" fill="#0a0a0c"/>
        <rect x="40" y="60" width="220" height="166" rx="9" fill="url(#w${id})"/>
        <rect x="40" y="60" width="220" height="166" rx="9" fill="url(#g${id})"/>
        <circle cx="150" cy="56" r="2" fill="#333"/>
        <rect x="82" y="248" width="136" height="6" rx="3" fill="#000" opacity=".08"/>
      </svg>`;
    },
    buds(hex, id) {
      const s = shade(hex, -.12);
      return `<svg viewBox="0 0 300 300" class="dev">
        <defs><linearGradient id="c${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(hex, .05)}"/><stop offset="1" stop-color="${shade(hex, -.14)}"/></linearGradient></defs>
        <rect x="70" y="110" width="160" height="120" rx="46" fill="url(#c${id})" stroke="${s}"/>
        <path d="M72 150 H228" stroke="${shade(hex, -.2)}" stroke-width="1.5"/>
        <circle cx="150" cy="182" r="4" fill="#6bd37a"/>
        <g transform="translate(92 54) rotate(-14)"><ellipse cx="24" cy="22" rx="22" ry="20" fill="${hex}" stroke="${s}"/><rect x="16" y="34" width="14" height="46" rx="7" fill="${hex}" stroke="${s}"/><circle cx="18" cy="18" r="6" fill="#222" opacity=".6"/></g>
        <g transform="translate(166 50) rotate(12)"><ellipse cx="24" cy="22" rx="22" ry="20" fill="${hex}" stroke="${s}"/><rect x="18" y="34" width="14" height="46" rx="7" fill="${hex}" stroke="${s}"/><circle cx="30" cy="18" r="6" fill="#222" opacity=".6"/></g>
      </svg>`;
    },
    watch(hex, id) {
      return `<svg viewBox="0 0 300 300" class="dev">
        <defs>${wallpaper(id, "#3a6fd8")}</defs>
        <rect x="112" y="10" width="76" height="100" rx="16" fill="${shade(hex, .05)}"/>
        <rect x="112" y="190" width="76" height="100" rx="16" fill="${shade(hex, .05)}"/>
        <rect x="92" y="78" width="116" height="144" rx="34" fill="${shade(hex, -.1)}"/>
        <rect x="100" y="86" width="100" height="128" rx="28" fill="#000"/>
        <circle cx="150" cy="150" r="38" fill="none" stroke="#fa2d48" stroke-width="7" stroke-dasharray="180 240" transform="rotate(-90 150 150)"/>
        <circle cx="150" cy="150" r="27" fill="none" stroke="#a6ff00" stroke-width="7" stroke-dasharray="120 200" transform="rotate(-90 150 150)"/>
        <circle cx="150" cy="150" r="16" fill="none" stroke="#00d9ff" stroke-width="7" stroke-dasharray="70 120" transform="rotate(-90 150 150)"/>
        <rect x="206" y="120" width="8" height="26" rx="4" fill="${shade(hex, -.2)}"/>
      </svg>`;
    },
    charger(hex, id) {
      const s = shade(hex, -.15);
      return `<svg viewBox="0 0 300 300" class="dev">
        <path d="M150 196 C150 250 230 230 240 280" fill="none" stroke="${hex}" stroke-width="12" stroke-linecap="round"/>
        <path d="M150 196 C150 250 230 230 240 280" fill="none" stroke="${s}" stroke-width="12" stroke-linecap="round" opacity=".25"/>
        <rect x="140" y="178" width="20" height="26" rx="4" fill="${hex}" stroke="${s}"/>
        <rect x="98" y="62" width="104" height="120" rx="20" fill="${hex}" stroke="${s}"/>
        <rect x="118" y="34" width="10" height="32" rx="2" fill="#b9b9bc"/>
        <rect x="172" y="34" width="10" height="32" rx="2" fill="#b9b9bc"/>
        <rect x="136" y="124" width="28" height="10" rx="5" fill="${shade(hex, -.3)}"/>
      </svg>`;
    },
    case(hex, id) {
      return `<svg viewBox="0 0 300 300" class="dev">
        <rect x="88" y="26" width="128" height="250" rx="30" fill="${hex}" fill-opacity=".55" stroke="${shade(hex, -.2)}" stroke-width="3"/>
        <rect x="98" y="36" width="56" height="64" rx="16" fill="none" stroke="${shade(hex, -.25)}" stroke-width="3"/>
        <circle cx="152" cy="160" r="42" fill="none" stroke="${shade(hex, -.3)}" stroke-width="4" opacity=".7"/>
        <rect x="148" y="206" width="8" height="22" rx="4" fill="${shade(hex, -.3)}" opacity=".7"/>
        <path d="M108 60 Q 130 140 112 260" stroke="#fff" stroke-width="6" opacity=".35" fill="none" stroke-linecap="round"/>
      </svg>`;
    },
    speaker(hex, id) {
      return `<svg viewBox="0 0 300 300" class="dev">
        <defs><linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(hex, .1)}"/><stop offset="1" stop-color="${shade(hex, -.2)}"/></linearGradient>
        <pattern id="m${id}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#000" opacity=".22"/></pattern></defs>
        <g transform="rotate(-18 150 150)">
          <rect x="40" y="104" width="220" height="92" rx="46" fill="url(#s${id})"/>
          <rect x="40" y="104" width="220" height="92" rx="46" fill="url(#m${id})"/>
          <ellipse cx="44" cy="150" rx="12" ry="40" fill="${shade(hex, -.3)}"/>
          <ellipse cx="256" cy="150" rx="12" ry="40" fill="${shade(hex, -.3)}"/>
          <rect x="120" y="138" width="60" height="24" rx="6" fill="#fff" opacity=".85"/>
          <text x="150" y="155" text-anchor="middle" font-family="Inter,system-ui" font-weight="800" font-size="13" fill="${shade(hex, -.3)}">JBL</text>
        </g>
      </svg>`;
    }
  };

  window.deviceArt = function (producto, colorIdx = 0) {
    const color = (producto.colores[colorIdx] || producto.colores[0])[1];
    if (producto.img) {
      return `<img class="dev" src="${producto.img}" alt="${producto.nombre}" loading="lazy">`;
    }
    const fn = draw[producto.tipo] || draw.phone;
    return fn(color, ++uid);
  };
})();
