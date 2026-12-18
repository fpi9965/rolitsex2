import { useEffect, useRef } from "react";
import { Timer } from "lucide-react";
import type { Gender } from "@contracts/cards";
import { CARD_DURATION_MS } from "@contracts/game";
import { expiredNote, timerCopy } from "./tease";
import { useServerTime } from "./useServerTime";

type CardTimerProps = {
  endsAt: number;
  serverTime: number;
  stage: number;
  gender: Gender;
  onTick: (second: number) => void;
  onExpire: () => void;
  onSecond?: (seconds: number, expired: boolean) => void;
};

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function CardTimer({ endsAt, serverTime, stage, gender, onTick, onExpire, onSecond }: CardTimerProps) {
  const now = useServerTime(serverTime, 250);
  const previousSeconds = useRef<number | null>(null);

  useEffect(() => {
    previousSeconds.current = null;
  }, [endsAt]);

  const remainingMs = Math.max(0, endsAt - now);
  const seconds = Math.ceil(remainingMs / 1000);
  const expired = remainingMs === 0;
  const urgent = !expired && seconds <= 10;
  const progress = Math.min(1, remainingMs / CARD_DURATION_MS);

  useEffect(() => {
    const previous = previousSeconds.current;
    if (previous === seconds) return;
    if (expired) {
      if (previous !== null && previous > 0) onExpire();
    } else if (seconds > 0 && seconds <= 10 && (previous === null || seconds < previous)) {
      onTick(seconds);
    }
    previousSeconds.current = seconds;
  }, [expired, onExpire, onTick, seconds]);

  useEffect(() => {
    onSecond?.(seconds, expired);
  }, [expired, onSecond, seconds]);

  return (
    <div
      className={`card-timer${urgent ? " urgent" : ""}${expired ? " expired" : ""}`}
      role="timer"
      aria-label={expired ? "انتهى وقت التحدي" : `تبقى ${seconds} ثانية`}
    >
      <div className="timer-heading">
        <span><Timer aria-hidden="true" /> {timerCopy(stage, gender, seconds, expired)}</span>
        <bdi>{expired ? "0:00" : formatTime(seconds)}</bdi>
      </div>
      <div className="timer-track" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      {expired && <p>{expiredNote(gender)}</p>}
    </div>
  );
}
