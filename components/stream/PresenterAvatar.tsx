import { MOUTH_GEOMETRY } from "@/lib/presenter/visemes";
import type { PresenterState } from "@/hooks/usePresenter";

const EYEBROWS: Record<PresenterState["expression"], { left: string; right: string }> = {
  neutral: { left: "M64 70 Q78 62 92 68", right: "M108 68 Q122 62 136 70" },
  smile: { left: "M64 66 Q78 58 92 64", right: "M108 64 Q122 58 136 66" },
  curious: { left: "M64 58 Q78 46 92 58", right: "M108 68 Q122 62 136 70" },
};

/**
 * Upper-body safari-guide presenter rig, rendered as SVG. Mouth geometry,
 * blinking, head sway, and eyebrow expression are all driven by
 * `usePresenter`'s animation state.
 */
export function PresenterAvatar({ state }: { state: PresenterState }) {
  const mouth = MOUTH_GEOMETRY[state.mouth];
  const eyebrows = EYEBROWS[state.expression];

  return (
    <svg viewBox="0 0 200 240" className="h-full w-full" aria-hidden="true">
      {/* Shoulders / shirt */}
      <path d="M10 240 L10 205 Q10 165 55 152 L145 152 Q190 165 190 205 L190 240 Z" fill="#7c8f5a" />
      {/* Neckerchief */}
      <path d="M82 150 L118 150 L100 182 Z" fill="#10b981" />

      <g
        style={{
          transform: `translate(${state.headShiftX}px, 0) rotate(${state.headTiltDeg}deg)`,
          transformOrigin: "100px 200px",
          transition: "transform 1.2s ease-in-out",
        }}
      >
        {/* Neck */}
        <rect x="85" y="125" width="30" height="35" rx="8" fill="#d9a679" />
        {/* Head */}
        <ellipse cx="100" cy="92" rx="54" ry="58" fill="#e0b08c" />
        {/* Ears */}
        <ellipse cx="45" cy="96" rx="8" ry="13" fill="#d9a679" />
        <ellipse cx="155" cy="96" rx="8" ry="13" fill="#d9a679" />
        {/* Hair */}
        <path d="M46 78 Q48 28 100 28 Q152 28 154 78 Q142 52 100 52 Q58 52 46 78 Z" fill="#4a3324" />

        {/* Eyebrows */}
        <path d={eyebrows.left} stroke="#4a3324" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d={eyebrows.right} stroke="#4a3324" strokeWidth="4" fill="none" strokeLinecap="round" />

        {/* Eyes */}
        {state.blink ? (
          <>
            <path d="M65 86 H88" stroke="#4a3324" strokeWidth="3" strokeLinecap="round" />
            <path d="M112 86 H135" stroke="#4a3324" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="76" cy="86" rx="10" ry="12" fill="#ffffff" />
            <circle cx="78" cy="88" r="5" fill="#2d2d2d" />
            <ellipse cx="124" cy="86" rx="10" ry="12" fill="#ffffff" />
            <circle cx="122" cy="88" r="5" fill="#2d2d2d" />
          </>
        )}

        {/* Nose */}
        <path d="M100 92 Q105 108 98 112" stroke="#c08a5f" strokeWidth="3" fill="none" strokeLinecap="round" />

        {/* Blush, only when smiling */}
        {state.expression === "smile" && (
          <>
            <ellipse cx="68" cy="112" rx="10" ry="6" fill="#f4a896" opacity="0.5" />
            <ellipse cx="132" cy="112" rx="10" ry="6" fill="#f4a896" opacity="0.5" />
          </>
        )}

        {/* Mouth */}
        <ellipse cx="100" cy="128" rx={mouth.rx} ry={mouth.ry} fill="#9a4a4a" />
        {mouth.teeth && (
          <rect
            x={100 - mouth.rx * 0.6}
            y={128 - mouth.ry * 0.5}
            width={mouth.rx * 1.2}
            height={Math.max(mouth.ry * 0.35, 2)}
            fill="#fdfdfd"
            rx="1.5"
          />
        )}
      </g>
    </svg>
  );
}
