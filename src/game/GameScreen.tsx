import { useCallback, useEffect, useRef, useState } from "react";
import { playSound, playSoundFromGesture, syncDesirePulse } from "./audio";
import { vibrateReveal } from "./haptics";
import { Flame, LogOut, RefreshCw, Share2, Volume2, VolumeX, WifiOff } from "lucide-react";
import type { RoomState } from "@contracts/game";
import { CARD_HEAT, SKIP_HEAT, STAGES } from "@contracts/game";
import { Dial } from "./Dial";
import { CardMotif, LipsMark, StageSketch } from "./LineArt";
import { CardTimer } from "./CardTimer";
import { SecretRound } from "./SecretRound";
import {
  cardAfter,
  cardTeaser,
  coverTitle,
  doneLabel,
  emptyStage,
  heatBand,
  heatCopy,
  nextStageLabel,
  revealButton,
  secretFoot,
  skipLabel,
  spinLabel,
  streakCopy,
  turnTitle,
  waitHint,
} from "./tease";

type GameScreenProps = {
  state: RoomState;
  busy: boolean;
  spinning: boolean;
  actionError?: string;
  secretError?: string;
  connected: boolean;
  refreshing: boolean;
  notice?: string;
  soundMuted: boolean;
  onToggleSound: () => void;
  onSpin: () => void;
  onDone: () => void;
  onSkip: () => void;
  onNextStage: () => void;
  onSubmitAnswer: (answer: string) => void;
  onFinishSecret: () => void;
  onTimerTick: (second: number) => void;
  onTimerExpire: () => void;
  onShare: () => void;
  onLeave: () => void;
};

export function GameScreen(props: GameScreenProps) {
  const { state, busy, actionError, secretError, connected, refreshing } = props;
  const cardRef = useRef<HTMLElement>(null);
  const [atmosphere, setAtmosphere] = useState<"soft" | "romantic" | "bold">(() => {
    try {
      const saved = localStorage.getItem("rolit-atmosphere");
      return saved === "soft" || saved === "romantic" || saved === "bold" ? saved : "bold";
    } catch {
      return "bold";
    }
  });
  function chooseAtmosphere(value: "soft" | "romantic" | "bold") {
    setAtmosphere(value);
    try { localStorage.setItem("rolit-atmosphere", value); } catch { /* Storage unavailable. */ }
    void playSoundFromGesture("reveal");
  }
  const stage = STAGES.find((item) => item.id === state.stage) ?? STAGES[0];
  const cardVersion = state.card ? state.version : null;
  const [revealedVersion, setRevealedVersion] = useState<number | null>(null);
  const [earlyRevealVersion, setEarlyRevealVersion] = useState<number | null>(null);
  const cardVisible = cardVersion !== null && (revealedVersion === cardVersion || earlyRevealVersion === cardVersion);
  const revealDelay = state.me.isTurn ? 2500 : 6000;
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const onSecond = useCallback((seconds: number, expired: boolean) => {
    setSecondsLeft(expired ? 0 : seconds);
  }, []);
  const urgent = secondsLeft !== null && secondsLeft > 0 && secondsLeft <= 10;
  const gender = state.me.gender;

  useEffect(() => {
    syncDesirePulse(state.heat, urgent, true);
    return () => syncDesirePulse(0, false, false);
  }, [state.heat, urgent]);

  useEffect(() => {
    if (cardVersion === null) return;
    const timeout = window.setTimeout(() => {
      setRevealedVersion((current) => {
        if (current === cardVersion) return current;
        playSound("reveal");
        vibrateReveal();
        return cardVersion;
      });
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : revealDelay);
    return () => window.clearTimeout(timeout);
  }, [cardVersion, revealDelay]);

  useEffect(() => {
    if (cardVersion === null) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frame = requestAnimationFrame(() => {
      cardRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    });
    return () => cancelAnimationFrame(frame);
  }, [cardVersion]);

  return (
    <main className={`app-shell game-screen atmosphere-${atmosphere} heat-${heatBand(state.heat)}${urgent ? " timer-urgent" : ""}`}>
      <div className="ambient" aria-hidden="true" />
      {props.notice && <div className="toast" role="status">{props.notice}</div>}
      <div className="game-wrap">
        <header className="game-topbar">
          <div className="room-identity">
            <span className="room-chip">غرفة <bdi>{state.code}</bdi></span>
            <span className={connected ? "connection-state" : "connection-state offline"} role="status">
              {connected ? <RefreshCw className={refreshing ? "refreshing" : ""} aria-hidden="true" /> : <WifiOff aria-hidden="true" />}
              {connected ? "متزامن" : "إعادة اتصال"}
            </span>
          </div>
          <div className="topbar-actions">
            <button
              className="icon-button"
              type="button"
              onClick={props.onToggleSound}
              aria-label={props.soundMuted ? "تشغيل المؤثرات الصوتية" : "كتم المؤثرات الصوتية"}
              aria-pressed={props.soundMuted}
              title={props.soundMuted ? "تشغيل المؤثرات الصوتية" : "كتم المؤثرات الصوتية"}
            >
              {props.soundMuted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
            </button>
            <button className="icon-button" type="button" onClick={props.onShare} aria-label="مشاركة رابط الغرفة" title="مشاركة رابط الغرفة"><Share2 aria-hidden="true" /></button>
            <button className="icon-button" type="button" onClick={props.onLeave} aria-label="الخروج على هذا الجهاز" title="الخروج على هذا الجهاز"><LogOut aria-hidden="true" /></button>
          </div>
        </header>

        <section className="play-view">
          <div className="players-line">
            <span><small>أنت</small>{state.me.name}</span>
            <span className="versus" aria-hidden="true">×</span>
            <span><small>الطرف الآخر</small>{state.partner?.name}</span>
          </div>

          <ol className="stage-rail" aria-label="مراحل اللعبة">
            {STAGES.map((item) => (
              <li key={item.id} className={item.id === state.stage ? "current" : item.id < state.stage ? "passed" : ""} aria-current={item.id === state.stage ? "step" : undefined}>
                <span>{item.id}</span><small>{item.name}</small>
              </li>
            ))}
          </ol>

          <figure className="stage-art">
            <StageSketch key={state.stage} stage={state.stage} />
          </figure>

          <section className="atmosphere-picker" aria-label="مستوى الأجواء">
            <p>أجواء ليلتكما <span aria-hidden="true">✦</span></p>
            <div className="atmosphere-options" role="group" aria-label="اختيار الأجواء">
              <button type="button" aria-pressed={atmosphere === "soft"} onClick={() => chooseAtmosphere("soft")}>هادئة</button>
              <button type="button" aria-pressed={atmosphere === "romantic"} onClick={() => chooseAtmosphere("romantic")}>رومانسية</button>
              <button type="button" aria-pressed={atmosphere === "bold"} onClick={() => chooseAtmosphere("bold")}>جريئة جدًا</button>
            </div>
            <button className="sound-test-button" type="button" onClick={() => { if (props.soundMuted) props.onToggleSound(); void playSoundFromGesture("reveal"); }}>
              {props.soundMuted ? "تشغيل الصوت وتجربته ♫" : "جرّب المؤثرات الصوتية ♫"}
            </button>
            <small>{atmosphere === "bold" ? "وهج دافئ وأنفاس اصطناعية وإيقاع متصاعد" : atmosphere === "romantic" ? "إضاءة ناعمة وانتقالات حالمة" : "أجواء هادئة ومؤثرات خفيفة"}</small>
          </section>
          <div className="heat-panel">
            <div className="heat-heading">
              <span><Flame aria-hidden="true" /> {heatCopy(state.heat, state.stage, gender)}</span>
              <strong>{state.heat}%</strong>
            </div>
            <div className="heat-track" role="progressbar" aria-label="مؤشر اللهيب" aria-valuemin={0} aria-valuemax={100} aria-valuenow={state.heat}>
              <span style={{ transform: `scaleX(${state.heat / 100})` }} />
            </div>
            <div className="heat-foot">
              <span>{streakCopy(state.streak, gender)}</span>
              <span>{secretFoot(Boolean(state.secret), state.secretIn, gender)}</span>
            </div>
          </div>

          {state.secret ? (
            <SecretRound
              key={state.secret.id}
              secret={state.secret}
              gender={gender}
              roomCode={state.code}
              meId={state.me.id}
              meName={state.me.name}
              partnerName={state.partner?.name ?? "الطرف الآخر"}
              serverTime={state.serverTime}
              isPending={busy}
              error={secretError}
              onSubmit={props.onSubmitAnswer}
              onFinish={props.onFinishSecret}
            />
          ) : (
            <>
              <div className={state.me.isTurn ? "turn-banner my-turn" : "turn-banner"} role="status">
                <p>{turnTitle(state.stage, gender, state.me.isTurn, state.partner?.name ?? "الطرف الآخر", state.partner?.gender ?? null)}</p>
                <span>{stage.hint}</span>
              </div>

              <div className="dial-box">
                <Dial slots={state.slots} cardSlot={state.card?.slot ?? null} version={state.version} spinning={props.spinning} />
                {state.me.isTurn && !state.card && (
                  <button className="spin-button" type="button" onClick={props.onSpin} disabled={busy || state.remaining === 0}>
                    {spinLabel(state.stage, gender, busy)}
                  </button>
                )}
              </div>

              {state.card && (
                <article ref={cardRef} className={`question-card suspense-card${cardVisible ? " suspense-revealed" : " suspense-hidden"}`} aria-live="polite">
                  <div className="silk-curtain" aria-hidden="true" />
                  <CardTimer
                    endsAt={state.card.endsAt}
                    serverTime={state.serverTime}
                    stage={state.stage}
                    gender={gender}
                    onTick={props.onTimerTick}
                    onExpire={props.onTimerExpire}
                    onSecond={onSecond}
                  />
                  {!cardVisible ? (
                    <div className="suspense-cover" role="status">
                      <CardMotif />
                      <strong>{coverTitle(state.stage, gender, state.me.isTurn)}</strong>
                      <div className="teaser-row">
                        <LipsMark />
                        <p className="teaser-line">{cardTeaser(state.stage, gender, state.version + (state.card.slot ?? 0))}</p>
                      </div>
                      <button type="button" className="secondary-button" onClick={() => { setEarlyRevealVersion(cardVersion); setRevealedVersion(cardVersion); vibrateReveal(); void playSoundFromGesture("reveal"); }}>
                        {revealButton(gender)}
                      </button>
                    </div>
                  ) : (
                    <div className="suspense-content">
                  <p className="card-owner">بطاقة {state.card.forName} · دورك الخاص</p>
                  <p className="question-text">{state.card.text}</p>
                  <p className="card-tease">{cardAfter(state.stage, gender)}</p>
                    </div>
                  )}
                </article>
              )}

              {!state.card && state.remaining === 0 && <p className="empty-stage" role="status">{emptyStage(gender)}</p>}
              {actionError && <p className="error-message" role="alert">{actionError}</p>}

              {state.me.isTurn ? (
                <div className="game-actions">
                  {state.card ? (
                    <>
                      <button className="done-button" type="button" onClick={props.onDone} disabled={busy}>{doneLabel(state.stage, gender)} <bdi>+{CARD_HEAT}</bdi></button>
                      <button className="skip-button" type="button" onClick={props.onSkip} disabled={busy}>{skipLabel(state.stage, gender)} <bdi>−{SKIP_HEAT}</bdi></button>
                    </>
                  ) : (
                    <button className="next-button" type="button" onClick={props.onNextStage} disabled={busy}>
                      {nextStageLabel(state.stage, gender)}
                    </button>
                  )}
                </div>
              ) : (
                <p className="turn-hint">{waitHint(gender)}</p>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
