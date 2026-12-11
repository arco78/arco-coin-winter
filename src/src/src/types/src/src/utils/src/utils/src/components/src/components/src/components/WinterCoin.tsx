import React, { useId, useRef, useState } from 'react';
import { CoinSkin, FloatingTap } from '../types/game';

interface CoinArtworkProps {
  skin: CoinSkin;
  size?: number;
  showIcicles?: boolean;
  className?: string;
}

export const CoinArtwork: React.FC<CoinArtworkProps> = ({
  skin,
  size = 280,
  showIcicles = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const rimGradId = `rim-${uid}`;
  const faceGradId = `face-${uid}`;
  const emblemGradId = `emblem-${uid}`;
  const emblemSideId = `emblem-side-${uid}`;
  const iceGradId = `ice-${uid}`;
  const topArcId = `top-arc-${uid}`;
  const botArcId = `bot-arc-${uid}`;
  const clipCoinId = `clip-coin-${uid}`;
  const glassDomeId = `glass-dome-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none overflow-visible ${className}`}
    >
      <defs>
        {/* Metallic Outer Rim Gradient */}
        <linearGradient id={rimGradId} x1="40" y1="30" x2="320" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={skin.outerRimStart} />
          <stop offset="45%" stopColor={skin.outerRimMid} />
          <stop offset="78%" stopColor={skin.outerRimEnd} />
          <stop offset="100%" stopColor={skin.outerRimStart} />
        </linearGradient>

        {/* Inner Coin Face Gradient (1000% Crystal-Clear Translucent Glass) */}
        <radialGradient id={faceGradId} cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor={skin.faceBgStart} stopOpacity="0.10" />
          <stop offset="100%" stopColor={skin.faceBgEnd} stopOpacity="0.22" />
        </radialGradient>

        {/* Liquid Glass Specular Dome Highlight */}
        <linearGradient id={glassDomeId} x1="180" y1="70" x2="180" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* 3D Faceted A Emblem Main Face */}
        <linearGradient id={emblemGradId} x1="125" y1="100" x2="235" y2="255" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={skin.emblemHighlight} />
          <stop offset="35%" stopColor={skin.emblemPrimary} />
          <stop offset="100%" stopColor={skin.emblemSecondary} />
        </linearGradient>

        {/* 3D Bevel Side Shade */}
        <linearGradient id={emblemSideId} x1="180" y1="110" x2="240" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.72" />
        </linearGradient>

        {/* Translucent Icicle Gradient */}
        <linearGradient id={iceGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.90" />
          <stop offset="55%" stopColor={skin.icicleTint} stopOpacity="0.65" />
          <stop offset="100%" stopColor={skin.icicleTint} stopOpacity="0.12" />
        </linearGradient>

        {/* Circular Text Paths */}
        <path id={topArcId} d="M 56 180 A 124 124 0 0 1 304 180" />
        <path id={botArcId} d="M 62 192 A 118 118 0 0 0 298 192" />

        <clipPath id={clipCoinId}>
          <circle cx="180" cy="180" r="108" />
        </clipPath>
      </defs>

      {/* Outer Knurled Edge Shadow / 3D Coin Thickness */}
      <circle cx="183" cy="187" r="154" fill="#020617" fillOpacity="0.22" />
      <circle
        cx="180"
        cy="180"
        r="153"
        stroke={skin.outerRimEnd}
        strokeWidth="6"
        strokeDasharray="3.5 3.5"
        opacity="0.68"
      />

      {/* Main Metallic + Glass Rim Ring */}
      <circle cx="180" cy="180" r="149" fill={`url(#${rimGradId})`} fillOpacity="0.45" />
      <circle cx="180" cy="180" r="148" stroke="#FFFFFF" strokeOpacity="0.62" strokeWidth="1.8" />
      <circle cx="180" cy="180" r="118" fill="#071122" fillOpacity="0.12" stroke={skin.outerRimMid} strokeWidth="2.2" />

      {/* Luminous Inner Halo Ring */}
      <circle
        cx="180"
        cy="180"
        r="113"
        stroke={skin.innerRingGlow}
        strokeWidth="3.2"
        strokeOpacity="0.88"
      />
      <circle
        cx="180"
        cy="180"
        r="113"
        stroke="#FFFFFF"
        strokeWidth="1"
        strokeOpacity="0.6"
      />

      {/* Inner Coin Face */}
      <circle cx="180" cy="180" r="108" fill={`url(#${faceGradId})`} />

      {/* Inner Face Winter Textures & Snowflakes (clipped) */}
      <g clipPath={`url(#${clipCoinId})`}>
        {/* Subtle Radial Frost Rays */}
        <g opacity="0.14" stroke={skin.snowflakeColor} strokeWidth="1">
          <line x1="180" y1="65" x2="180" y2="295" />
          <line x1="65" y1="180" x2="295" y2="180" />
          <line x1="98" y1="98" x2="262" y2="262" />
          <line x1="262" y1="98" x2="98" y2="262" />
          <circle cx="180" cy="180" r="78" strokeDasharray="4 6" />
          <circle cx="180" cy="180" r="52" strokeDasharray="2 5" />
        </g>

        {/* Engraved Snowflakes around center */}
        {[
          { cx: 124, cy: 126, s: 0.9 },
          { cx: 238, cy: 128, s: 0.85 },
          { cx: 122, cy: 232, s: 0.8 },
          { cx: 236, cy: 230, s: 0.9 },
          { cx: 180, cy: 96, s: 0.72 },
          { cx: 180, cy: 264, s: 0.72 },
        ].map((sf, idx) => (
          <g
            key={idx}
            transform={`translate(${sf.cx}, ${sf.cy}) scale(${sf.s})`}
            stroke={skin.snowflakeColor}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.48"
          >
            <line x1="0" y1="-12" x2="0" y2="12" />
            <line x1="-10.4" y1="-6" x2="10.4" y2="6" />
            <line x1="-10.4" y1="6" x2="10.4" y2="-6" />
            <path d="M-3 -8 L0 -5 L3 -8 M-3 8 L0 5 L3 8" />
            <path d="M-8 -2 L-5 -3 L-6 -6 M8 2 L5 3 L6 6" />
          </g>
        ))}

        {/* Skin-specific Inner Ornament Motifs */}
        {skin.ornamentStyle === 'holly' && (
          <g opacity="0.9">
            <path d="M96 178 C 82 168, 84 156, 98 164 C 102 152, 114 156, 108 172 Z" fill="#15803D" />
            <path d="M96 182 C 82 192, 84 204, 98 196 C 102 208, 114 204, 108 188 Z" fill="#166534" />
            <circle cx="105" cy="180" r="4" fill="#EF4444" />
            <circle cx="99" cy="174" r="3" fill="#DC2626" />
            <g transform="translate(360, 0) scale(-1, 1)">
              <path d="M96 178 C 82 168, 84 156, 98 164 C 102 152, 114 156, 108 172 Z" fill="#15803D" />
              <path d="M96 182 C 82 192, 84 204, 98 196 C 102 208, 114 204, 108 188 Z" fill="#166534" />
              <circle cx="105" cy="180" r="4" fill="#EF4444" />
              <circle cx="99" cy="174" r="3" fill="#DC2626" />
            </g>
          </g>
        )}

        {skin.ornamentStyle === 'crystal' && (
          <g stroke={skin.accentOrnament} strokeWidth="1.5" opacity="0.65">
            <polygon points="104,180 116,168 124,180 116,192" fill={skin.accentOrnament} fillOpacity="0.2" />
            <polygon points="256,180 244,168 236,180 244,192" fill={skin.accentOrnament} fillOpacity="0.2" />
          </g>
        )}

        {skin.ornamentStyle === 'aurora' && (
          <g opacity="0.32">
            <path
              d="M72 140 Q 140 100, 190 145 T 290 130"
              stroke="#34D399"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M70 220 Q 150 250, 210 210 T 292 228"
              stroke="#2DD4BF"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        )}

        {skin.ornamentStyle === 'wreath' && (
          <circle
            cx="180"
            cy="180"
            r="96"
            stroke={skin.accentOrnament}
            strokeWidth="2"
            strokeDasharray="2 7"
            opacity="0.55"
          />
        )}

        {skin.ornamentStyle === 'geometric' && (
          <polygon
            points="180,82 265,131 265,229 180,278 95,229 95,131"
            stroke={skin.accentOrnament}
            strokeWidth="1.4"
            fill="none"
            opacity="0.35"
          />
        )}

        {skin.ornamentStyle === 'crown' && (
          <g transform="translate(180, 102)" opacity="0.9">
            <path
              d="M-22 8 L-26 -8 L-10 0 L0 -14 L10 0 L26 -8 L22 8 Z"
              fill="#FACC15"
              stroke="#FEF08A"
              strokeWidth="1.2"
            />
            <circle cx="0" cy="-15" r="2.5" fill="#EF4444" />
          </g>
        )}

        {/* iOS 27 Liquid Glass Curved Lens Dome */}
        <ellipse cx="180" cy="126" rx="92" ry="56" fill={`url(#${glassDomeId})`} />

        {/* Diagonal Specular Sheen */}
        <path
          d="M90 70 L160 70 L270 290 L200 290 Z"
          fill="white"
          opacity="0.08"
        />
      </g>

      {/* Engraved ARCO / COIN Rim Text */}
      <text
        fill="#FFFFFF"
        fillOpacity="0.95"
        fontSize="20"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
        letterSpacing="5"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          ❄ ARCO ❄
        </textPath>
      </text>
      <text
        fill="#FFFFFF"
        fillOpacity="0.9"
        fontSize="19"
        fontWeight="700"
        fontFamily="Outfit, sans-serif"
        letterSpacing="5"
      >
        <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
          COIN
        </textPath>
      </text>

      {/* Side Rim Baubles */}
      <circle cx="48" cy="180" r="6" fill={skin.outerRimStart} stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="312" cy="180" r="6" fill={skin.outerRimStart} stroke="#0F172A" strokeWidth="1.5" />

      {/* Center 3D Faceted "A" Emblem */}
      <g filter="drop-shadow(0px 8px 14px rgba(0, 0, 0, 0.55))">
        {/* Back Outer A Silhouette */}
        <path
          d="M180 110 L238 238 L208 238 L195 207 L157 207 L144 238 L118 238 Z"
          fill={`url(#${emblemGradId})`}
          stroke={skin.emblemHighlight}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Metallic Right Facet Bevel for 3D depth */}
        <path
          d="M180 110 L238 238 L218 238 L180 148 Z"
          fill={`url(#${emblemSideId})`}
          opacity="0.65"
        />
        {/* Inner Cutout Triangle */}
        <path
          d="M180 152 L195 190 L165 190 Z"
          fill={skin.faceBgEnd}
          fillOpacity="0.72"
          stroke={skin.emblemHighlight}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Metallic Silver Shard Accent inside A */}
        <path
          d="M180 152 L195 190 L180 183 Z"
          fill="#E2E8F0"
          opacity="0.85"
        />
        {/* Circuit / Frost Etching Lines on A */}
        <path
          d="M148 225 L164 207 M200 222 L214 232 M172 138 L163 160"
          stroke="#FFFFFF"
          strokeOpacity="0.48"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Snow Cap (Positioned on Outer Top Crest Above ARCO Text) & Hanging Icicles */}
      {showIcicles && (
        <g>
          {/* Outer Rim Snow Crest */}
          <path
            d="M84 58 C 108 32, 142 22, 180 22 C 218 22, 252 32, 276 58 C 266 56, 254 44, 240 44 C 224 44, 214 36, 198 35 C 180 34, 166 40, 148 36 C 130 33, 118 44, 102 45 C 92 46, 88 54, 84 58 Z"
            fill="#F8FAFC"
            opacity="0.92"
          />
          <path
            d="M92 52 C 115 30, 147 24, 180 24 C 213 24, 245 30, 268 52"
            stroke="#BAE6FD"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Translucent Hanging Icicles */}
          <path d="M56 226 L62 254 L68 232 L74 268 L80 238 Z" fill={`url(#${iceGradId})`} />
          <path d="M276 238 L283 272 L290 232 L296 258 L303 224 Z" fill={`url(#${iceGradId})`} />
          <path d="M132 322 L138 346 L145 326 Z" fill={`url(#${iceGradId})`} />
          <path d="M216 326 L223 348 L229 322 Z" fill={`url(#${iceGradId})`} />
          <path d="M84 62 L88 80 L93 60 Z" fill={`url(#${iceGradId})`} />
          <path d="M266 60 L271 81 L276 62 Z" fill={`url(#${iceGradId})`} />
        </g>
      )}
    </svg>
  );
};

interface SparkParticle {
  id: number;
  x: number;
  y: number;
  dx: string;
  dy: string;
  color: string;
}

interface InteractiveWinterCoinProps {
  skin: CoinSkin;
  isTurbo: boolean;
  comboLevel: number;
  canTap: boolean;
  floatingTaps: FloatingTap[];
  onCoinTap: (clientX: number, clientY: number, rect: DOMRect) => void;
}

export const InteractiveWinterCoin: React.FC<InteractiveWinterCoinProps> = ({
  skin,
  isTurbo,
  comboLevel,
  canTap,
  floatingTaps,
  onCoinTap,
}) => {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });
  const [shockwaves, setShockwaves] = useState<number[]>([]);
  const [sparks, setSparks] = useState<SparkParticle[]>([]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rx: -relY * 24,
      ry: relX * 24,
      scale: 0.93,
    });

    if (canTap) {
      const waveId = Date.now() + Math.random();
      setShockwaves((prev) => [...prev.slice(-4), waveId]);
      setTimeout(() => {
        setShockwaves((prev) => prev.filter((id) => id !== waveId));
      }, 520);

      // Spawn 5 crisp coin sparks flying out from tap point
      const tapX = e.clientX - rect.left;
      const tapY = e.clientY - rect.top;
      const newSparks: SparkParticle[] = Array.from({ length: 5 }, (_, idx) => {
        const angle = (Math.PI * 2 * idx) / 5 + Math.random() * 0.6;
        const dist = 36 + Math.random() * 42;
        return {
          id: waveId + idx + Math.random(),
          x: tapX,
          y: tapY,
          dx: `${Math.round(Math.cos(angle) * dist)}px`,
          dy: `${Math.round(Math.sin(angle) * dist)}px`,
          color: isTurbo || comboLevel >= 2 ? '#FDE047' : skin.emblemHighlight,
        };
      });
      setSparks((prev) => [...prev.slice(-15), ...newSparks]);
      setTimeout(() => {
        const ids = new Set(newSparks.map((s) => s.id));
        setSparks((prev) => prev.filter((s) => !ids.has(s.id)));
      }, 520);
    }

    onCoinTap(e.clientX, e.clientY, rect);
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, scale: 1 });
  };

  return (
    <div className="relative flex items-center justify-center py-2 sm:py-3 select-none">
      {/* Ambient Radial Aura Ring */}
      <div
        className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl transition-all duration-300 pointer-events-none"
        style={{
          background: isTurbo
            ? 'radial-gradient(circle, rgba(251,146,60,0.62) 0%, rgba(239,68,68,0.24) 55%, transparent 75%)'
            : comboLevel >= 2
            ? 'radial-gradient(circle, rgba(250,204,21,0.48) 0%, rgba(56,189,248,0.22) 55%, transparent 75%)'
            : `radial-gradient(circle, ${skin.auraColor} 0%, transparent 72%)`,
        }}
      />

      {/* Tap Shockwave Rings */}
      {shockwaves.map((id) => (
        <span
          key={id}
          className="pointer-events-none absolute w-60 h-60 sm:w-72 sm:h-72 rounded-full border-2 animate-shockwave"
          style={{
            borderColor: isTurbo ? '#FB923C' : skin.innerRingGlow,
          }}
        />
      ))}

      {/* Main 3D Tilt Interactive Coin Button */}
      <button
        ref={containerRef}
        type="button"
        onPointerDown={handlePointerDown}
        onPointerUp={resetTilt}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            onCoinTap(rect.left + rect.width / 2, rect.top + rect.height / 2, rect);
          }
        }}
        aria-label="Tap ARCO Coin"
        className="relative z-10 rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400/60 cursor-pointer touch-manipulation"
        style={{
          transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.scale})`,
          transition: 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="relative overflow-hidden rounded-full">
          <CoinArtwork
            skin={skin}
            size={280}
            className="w-[228px] h-[228px] sm:w-[268px] sm:h-[268px] md:w-[288px] md:h-[288px] drop-shadow-[0_18px_36px_rgba(0,0,0,0.62)]"
          />
          {/* Subtle Metallic Sheen Sweep */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full overflow-hidden opacity-35"
            aria-hidden="true"
          >
            <div className="w-16 h-[150%] -top-1/4 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-sheen" />
          </div>
        </div>

        {/* Coin Tap Sparkle Burst Particles */}
        {sparks.map((s) => (
          <span
            key={s.id}
            className="pointer-events-none absolute w-2 h-2 rounded-full animate-spark"
            style={
              {
                left: `${s.x}px`,
                top: `${s.y}px`,
                backgroundColor: s.color,
                boxShadow: `0 0 8px ${s.color}`,
                '--dx': s.dx,
                '--dy': s.dy,
              } as React.CSSProperties
            }
          />
        ))}
      </button>

      {/* Floating +Tap Popups */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-visible">
        {floatingTaps.map((tap) => (
          <span
            key={tap.id}
            className="absolute font-display font-extrabold text-2xl sm:text-3xl tracking-tight animate-float-tap drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]"
            style={{
              left: `${tap.x}px`,
              top: `${tap.y}px`,
              color: tap.isTurbo ? '#FDE047' : skin.tapTextColor,
            }}
          >
            +{tap.amount}
          </span>
        ))}
      </div>
    </div>
  );
};
