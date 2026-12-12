import { useId, type ReactNode } from "react";

type SceneProps = { className?: string };

function Art({
  label,
  viewBox,
  className,
  children,
}: {
  label: string;
  viewBox: string;
  className?: string;
  children: ReactNode;
}) {
  const id = `glow-${useId().replace(/:/g, "")}`;
  const decorative = label.length === 0;
  return (
    <svg
      className={`line-art ${className ?? ""}`}
      viewBox={viewBox}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
    >
      <defs>
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g className="line-sway" filter={`url(#${id})`}>
        {children}
      </g>
    </svg>
  );
}

function Stroke({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path className="line-aura" d={d} pathLength={1} />
      <path className={`line-stroke d${delay}`} d={d} pathLength={1} />
    </>
  );
}

export function CoupleKiss({ className }: SceneProps) {
  return (
    <Art className={className} viewBox="0 0 340 188" label="رجل وامرأة في مواجهة، على وشك القبلة">
      <Stroke d="M26 98C36 58 70 30 108 28C138 26 160 44 168 70C174 88 164 102 176 116C184 126 178 138 164 146C146 156 124 154 112 168C96 186 68 184 46 168C30 156 22 132 26 112" />
      <Stroke delay={1} d="M108 28C78 46 52 42 34 62" />
      <Stroke delay={1} d="M158 78C166 74 172 80 166 86" />
      <Stroke delay={2} d="M314 102C304 60 268 32 228 32C198 32 176 52 170 78C166 96 178 110 166 124C158 134 166 146 180 154C200 164 226 162 242 176C264 194 298 188 316 170C330 156 326 128 314 112" />
      <Stroke delay={2} d="M228 32C262 50 292 46 310 66" />
      <Stroke delay={3} d="M176 108C180 104 184 110 180 114" />
      <Stroke delay={3} d="M178 120C170 116 166 122 172 126" />
    </Art>
  );
}

export function WhisperScene({ className }: SceneProps) {
  return (
    <Art className={className} viewBox="0 0 300 168" label="شفتان تقتربان من أذن، همسة">
      <Stroke d="M188 28C214 22 240 40 242 68C244 98 224 118 204 112C186 106 190 84 198 74C206 64 198 52 186 58C176 64 174 82 184 90" />
      <Stroke delay={1} d="M198 70C192 78 194 90 204 92" />
      <Stroke delay={1} d="M46 86C70 62 112 58 136 78C146 88 142 104 122 110C100 116 74 108 58 96C48 88 44 90 46 86" />
      <Stroke delay={2} d="M58 92C86 100 112 98 128 90" />
      <Stroke delay={3} d="M140 84C158 74 170 78 184 70" />
      <Stroke delay={3} d="M142 96C160 92 174 98 188 92" />
    </Art>
  );
}

export function TouchScene({ className }: SceneProps) {
  return (
    <Art className={className} viewBox="0 0 300 190" label="يد تتتبع منحنى خصر وظهر">
      <Stroke d="M86 16C74 52 104 74 92 112C80 150 112 168 104 196" />
      <Stroke delay={1} d="M122 12C140 50 112 88 134 126C150 156 128 180 146 198" />
      <Stroke delay={1} d="M104 40C128 48 136 62 124 74" />
      <Stroke delay={2} d="M236 38C198 58 168 78 150 104" />
      <Stroke delay={2} d="M150 104C136 114 128 128 138 138" />
      <Stroke delay={3} d="M156 108C146 122 148 138 160 146" />
      <Stroke delay={3} d="M164 104C158 120 168 134 178 140" />
      <Stroke delay={3} d="M172 96C180 112 190 122 198 126" />
    </Art>
  );
}

export function KissScene({ className }: SceneProps) {
  return (
    <Art className={className} viewBox="0 0 300 160" label="شفتان في قبلة عميقة">
      <Stroke d="M28 86C62 48 118 46 152 82C140 98 104 112 70 106C46 100 30 94 28 86" />
      <Stroke delay={1} d="M48 92C78 104 118 102 146 90" />
      <Stroke delay={2} d="M272 88C238 50 182 48 150 84C164 100 200 114 234 108C256 102 270 96 272 88" />
      <Stroke delay={2} d="M250 94C220 106 180 104 156 92" />
      <Stroke delay={3} d="M146 88C154 96 160 108 152 116C144 108 148 96 146 88" />
    </Art>
  );
}

export function EmbraceScene({ className }: SceneProps) {
  return (
    <Art className={className} viewBox="0 0 320 170" label="جسدان متداخلان تحت غطاء، ظهر مقوّس ويدان متشابكتان">
      <Stroke d="M18 96C48 78 78 52 108 58C150 66 168 108 210 96C246 86 278 108 308 92" />
      <Stroke delay={1} d="M46 118C44 104 58 96 70 104C78 110 70 122 58 120C50 118 46 112 50 108" />
      <Stroke delay={1} d="M62 116C88 92 118 64 156 52C196 40 214 78 236 108C250 126 268 122 286 112" />
      <Stroke delay={2} d="M70 132C108 146 150 140 188 122C220 108 248 118 274 136" />
      <Stroke delay={2} d="M286 108C298 100 310 108 304 118C298 126 286 122 286 114" />
      <Stroke delay={3} d="M132 142C118 134 116 152 132 156C148 160 154 142 140 136" />
      <Stroke delay={3} d="M150 138C166 130 170 148 154 154C138 160 132 144 146 136" />
    </Art>
  );
}

export function CardMotif({ className }: SceneProps) {
  return (
    <Art className={`card-motif ${className ?? ""}`} viewBox="0 0 120 120" label="زخرفة البطاقة: وردة ولهب">
      <Stroke d="M18 28C18 16 28 10 40 14C34 22 28 24 18 28" />
      <Stroke d="M102 28C102 16 92 10 80 14C86 22 92 24 102 28" />
      <Stroke delay={1} d="M60 18C60 30 52 40 60 52C68 40 60 30 60 18C64 28 74 34 70 46C62 40 60 32 60 24" />
      <Stroke delay={2} d="M60 56C48 56 40 66 46 76C40 84 48 96 60 96C72 96 80 84 74 76C80 66 72 56 60 56C54 64 54 74 60 80C66 74 66 64 60 56" />
      <Stroke delay={3} d="M28 104C40 96 50 100 60 108C70 100 80 96 92 104" />
    </Art>
  );
}

export function LipsMark({ className }: SceneProps) {
  return (
    <Art className={`mark ${className ?? ""}`} viewBox="0 0 64 40" label="">
      <Stroke d="M6 22C16 10 28 10 32 20C36 10 48 10 58 22C48 30 38 32 32 26C26 32 16 30 6 22" />
      <Stroke delay={1} d="M14 22C22 26 28 26 32 22C36 26 42 26 50 22" />
    </Art>
  );
}

export function HeartFlame({ className }: SceneProps) {
  return (
    <Art className={`mark ${className ?? ""}`} viewBox="0 0 64 72" label="">
      <Stroke d="M32 28C32 18 22 12 16 20C10 28 16 36 32 50C48 36 54 28 48 20C42 12 32 18 32 28" />
      <Stroke delay={1} d="M32 8C32 16 28 20 32 28C36 20 32 16 32 8C34 16 40 18 38 26" />
    </Art>
  );
}

const stages = {
  1: WhisperScene,
  2: TouchScene,
  3: KissScene,
  4: EmbraceScene,
} as const;

export function StageSketch({ stage, className }: { stage: number; className?: string }) {
  const Scene = stages[stage as 1 | 2 | 3 | 4] ?? WhisperScene;
  return <Scene className={className} />;
}
