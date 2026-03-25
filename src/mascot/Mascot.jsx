import { useEffect, useMemo, useRef, useState } from "react";
import "./mascot.css";

const FLOOR_MARGIN = 18;
const HERO_BUFFER = 24;
const FOLLOW_STOP_MS = 900;
const GRAVITY = 0.88;
const ACTOR_WIDTH = 62;
const ACTOR_HEIGHT = 92;
const CLIMBABLE_HEIGHT = 132;
const BIG_PLATFORM_WIDTH = 150;
const PLATFORM_SELECTOR = [
  ".pd-card",
  ".education-card",
  ".project-card",
  ".service-card",
  ".achievement-card",
  ".photo-card",
  ".about-actions button",
  ".about-actions a",
  ".buttn a",
  ".links a",
  ".icons a",
  ".header",
  ".cv-modal",
  ".contact-card",
  "button",
  "a"
].join(", ");

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function pickRandom(list) {
  if (!list.length) return null;
  return list[Math.floor(Math.random() * list.length)];
}

function getPlatforms() {
  const elements = Array.from(document.querySelectorAll(PLATFORM_SELECTOR));
  const viewportH = window.innerHeight;
  return elements
    .map((element, index) => {
      if (!element.dataset.mascotVisitId) {
        element.dataset.mascotVisitId = `platform-${index}-${Math.round(element.offsetWidth)}x${Math.round(element.offsetHeight)}`;
      }
      const rect = element.getBoundingClientRect();
      if (rect.width < 54 || rect.height < 22) return null;
      if (rect.bottom < 0 || rect.top > viewportH) return null;
      return {
        id: element.dataset.mascotVisitId,
        element,
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
        centerX: rect.left + rect.width / 2,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.top - b.top || b.width - a.width);
}

function getHeroBottom() {
  const hero = document.getElementById("hero");
  if (!hero) return window.innerHeight;
  return hero.getBoundingClientRect().bottom;
}

function getScrollSpeed(prevY, nextY, dt) {
  if (!dt) return 0;
  return Math.abs(nextY - prevY) / Math.max(dt, 16);
}

function getFloorY() {
  return window.innerHeight - ACTOR_HEIGHT - FLOOR_MARGIN;
}

function getPlatformStandY(platform, offset = 8) {
  return clamp(platform.top - ACTOR_HEIGHT + offset, 26, getFloorY());
}

function platformAnchor(platform, side = "center") {
  if (side === "left") {
    return {
      x: clamp(platform.left + 10, 0, window.innerWidth - ACTOR_WIDTH),
      y: getPlatformStandY(platform),
    };
  }
  if (side === "right") {
    return {
      x: clamp(platform.right - ACTOR_WIDTH - 10, 0, window.innerWidth - ACTOR_WIDTH),
      y: getPlatformStandY(platform),
    };
  }
  return {
    x: clamp(platform.centerX - ACTOR_WIDTH * 0.5, 0, window.innerWidth - ACTOR_WIDTH),
    y: getPlatformStandY(platform),
  };
}

function makeGroundTarget(xBias) {
  return {
    x: clamp(xBias, 0, window.innerWidth - ACTOR_WIDTH),
    y: getFloorY(),
  };
}

function chooseBehaviorPlatform(platforms) {
  const visible = platforms.filter((p) => p.top > 20 && p.bottom < window.innerHeight - 8);
  const big = visible.filter((p) => p.width >= BIG_PLATFORM_WIDTH);
  return pickRandom(big.length ? big : visible);
}

function chooseNearbyGroundPoint(platform) {
  if (!platform) return makeGroundTarget(window.innerWidth * 0.5);
  const preferLeft = Math.random() > 0.5;
  const x = preferLeft ? platform.left - ACTOR_WIDTH - 10 : platform.right + 10;
  return makeGroundTarget(x);
}

function chooseNextTab(platforms, actorX) {
  const sorted = platforms
    .filter((p) => p.width > 90)
    .sort((a, b) => Math.abs(a.centerX - actorX) - Math.abs(b.centerX - actorX));
  return sorted[0] || pickRandom(platforms);
}

function canStepToPlatform(actorY, platform) {
  return Math.abs(getPlatformStandY(platform) - actorY) <= CLIMBABLE_HEIGHT;
}

function chooseBeePlatform(platforms, bee) {
  const candidates = platforms
    .filter((p) => bee.x >= p.left - 30 && bee.x <= p.right + 30 && p.top > 8)
    .sort((a, b) => Math.abs((a.top - 34) - bee.y) - Math.abs((b.top - 34) - bee.y));
  return candidates[0] || null;
}

function chooseBeeTarget(platforms, bee, actorY) {
  const platform = chooseBeePlatform(platforms, bee);
  if (platform) {
    return {
      platform,
      target: platformAnchor(platform, bee.x < platform.centerX ? 'left' : 'right'),
      mode: canStepToPlatform(actorY, platform) ? 'climb' : 'vault',
    };
  }
  return {
    platform: null,
    target: makeGroundTarget(bee.x - ACTOR_WIDTH * 0.5),
    mode: 'beehunt',
  };
}

function MascotFigure({ state, facing, pose }) {
  const direction = facing >= 0 ? 1 : -1;
  const isSit = ["sit", "lookdown", "settle", "lean", "perch"].includes(state);
  const isFall = state === "fall";
  const isClimb = state === "climb";
  const isPanic = state === "panic";
  const isBurst = ["burst", "vault", "hop"].includes(state);
  const isLay = state === "lay";
  const headTilt = pose.headTilt || 0;
  const bodyTilt = pose.bodyTilt || 0;
  const stride = pose.stride || 0;
  const bob = pose.bob || 0;
  const armSwing = pose.armSwing || 0;
  const breathe = pose.breathe || 0;

  if (isLay) {
    return (
      <svg className="mascot-svg" viewBox="0 0 82 64" aria-hidden="true">
        <g transform={`translate(2 ${breathe}) scale(${direction} 1) translate(${direction < 0 ? -82 : 0} 0)`}>
          <ellipse cx="38" cy="56" rx="26" ry="5" className="mascot-shadow" />
          <path d="M18 34 Q28 26 40 26 Q54 26 64 34" className="mascot-line" />
          <path d="M24 36 Q32 42 40 42 Q50 42 58 36" className="mascot-line" />
          <path d="M20 35 Q14 40 10 46" className="mascot-line" />
          <path d="M60 35 Q66 42 72 48" className="mascot-line" />
          <path d="M32 41 Q28 49 22 54" className="mascot-line" />
          <path d="M50 41 Q56 49 62 54" className="mascot-line" />
          <circle cx="16" cy="30" r="10" className="mascot-head" />
          <circle cx="13" cy="28" r="1.2" className="mascot-eye" />
          <circle cx="18" cy="28" r="1.2" className="mascot-eye" />
          <path d="M11 34 Q16 37 21 34" className="mascot-face" />
        </g>
      </svg>
    );
  }

  const leftLeg = isSit
    ? "M30 58 Q24 65 20 72 Q18 78 20 82"
    : isClimb
      ? "M30 58 Q22 50 16 42"
      : isBurst
        ? `M30 58 Q${18 - stride} 62 ${12 - stride} 74`
        : `M30 58 Q${26 - stride} 72 ${22 - stride} 84`;

  const rightLeg = isSit
    ? "M30 58 Q40 64 48 66 Q56 68 60 74"
    : isClimb
      ? "M30 58 Q40 48 48 36"
      : isBurst
        ? `M30 58 Q${42 + stride} 68 ${52 + stride} 80`
        : `M30 58 Q${38 + stride} 70 ${44 + stride} 84`;

  const leftArm = isClimb
    ? "M30 30 Q20 22 14 10"
    : isFall
      ? "M30 30 Q10 20 8 34"
      : isPanic
        ? "M30 30 Q16 10 10 24"
        : isSit
          ? "M30 32 Q20 36 16 46"
          : `M30 30 Q${20 - armSwing} 38 ${14 - armSwing} 52`;

  const rightArm = isClimb
    ? "M30 30 Q42 18 50 8"
    : isFall
      ? "M30 30 Q50 14 58 30"
      : isPanic
        ? "M30 30 Q48 8 56 20"
        : isSit
          ? "M30 32 Q38 40 42 50"
          : `M30 30 Q${40 + armSwing} 36 ${48 + armSwing} 49`;

  return (
    <svg className="mascot-svg" viewBox="0 0 62 92" aria-hidden="true">
      <g transform={`translate(0 ${bob}) scale(${direction} 1) translate(${direction < 0 ? -62 : 0} 0)`}>
        <ellipse cx="31" cy="87" rx="17" ry="4" className="mascot-shadow" />
        <g transform={`rotate(${bodyTilt} 30 48)`}>
          <path d={leftLeg} className="mascot-line" />
          <path d={rightLeg} className="mascot-line" />
          <path d={leftArm} className="mascot-line" />
          <path d={rightArm} className="mascot-line" />
          <path d={isSit ? "M30 26 Q28 40 30 58" : isFall ? "M30 22 Q26 40 30 58" : "M30 24 Q28 40 30 58"} className="mascot-line" />
          <path d={isClimb ? "M40 32 L56 8" : isSit ? "M38 40 L56 62" : isPanic ? "M38 24 L56 6" : "M38 32 L56 50"} className="mascot-stick" />
        </g>
        <g transform={`rotate(${headTilt} 30 14)`}>
          <circle cx="30" cy={isFall ? "16" : "14"} r="10" className="mascot-head" />
          <circle cx="27" cy={isFall ? "14" : "12"} r="1.2" className="mascot-eye" />
          <circle cx="33" cy={isFall ? "14" : "12"} r="1.2" className="mascot-eye" />
          <path d={isPanic ? "M25 19 Q30 15 35 19" : isFall ? "M25 19 Q30 22 35 19" : "M25 18 Q30 20 35 18"} className="mascot-face" />
        </g>
      </g>
    </svg>
  );
}


function BeeFigure({ phase = 0 }) {
  const wing = Math.sin(phase * 8) * 10;
  return (
    <svg className="bee-svg" viewBox="0 0 52 36" aria-hidden="true">
      <g>
        <ellipse cx="18" cy="13" rx="10" ry="6" className="bee-wing" transform={`rotate(${wing} 18 13)`} />
        <ellipse cx="31" cy="12" rx="10" ry="6" className="bee-wing" transform={`rotate(${-wing} 31 12)`} />
        <ellipse cx="26" cy="20" rx="13" ry="9" className="bee-body" />
        <path d="M18 20 H34" className="bee-stripe" />
        <path d="M21 15 H31" className="bee-stripe" />
        <circle cx="15" cy="20" r="5" className="bee-head" />
        <circle cx="14" cy="19" r="1.3" className="bee-eye" />
        <path d="M11 15 L8 10 M16 15 L18 10" className="bee-antenna" />
        <path d="M37 18 L45 16 L37 24 Z" className="bee-sting" />
      </g>
    </svg>
  );
}

export default function Mascot() {
  const actorRef = useRef({
    x: -100,
    y: 0,
    vx: 0,
    vy: 0,
    facing: 1,
    state: "hidden",
    target: null,
    platform: null,
    memoryPlatform: null,
    currentPlatform: null,
    lastMouseMove: 0,
    mouseX: window.innerWidth * 0.5,
    mouseY: window.innerHeight * 0.6,
    behaviorUntil: 0,
    nextBehaviorAt: 0,
    posePhase: 0,
    scrollY: window.scrollY,
    scrollSpeed: 0,
    lastTick: performance.now(),
    entered: false,
    visible: false,
    bee: {
      x: window.innerWidth * 0.68,
      y: Math.max(90, window.innerHeight * 0.3),
      vx: 0,
      vy: 0,
      targetX: window.innerWidth * 0.68,
      targetY: Math.max(90, window.innerHeight * 0.3),
      nextTurnAt: 0,
      phase: 0,
      visible: false,
    },
  });

  const [renderState, setRenderState] = useState({
    x: -140,
    y: getFloorY(),
    facing: 1,
    state: "hidden",
    pose: { stride: 0, bob: 0, armSwing: 0, headTilt: 0, bodyTilt: 0, breathe: 0 },
    visible: false,
    beeX: window.innerWidth * 0.68,
    beeY: Math.max(90, window.innerHeight * 0.3),
    beePhase: 0,
    beeVisible: false,
  });

  const rafRef = useRef(0);
  const refreshRef = useRef(0);
  const visitedTabsRef = useRef(new Set());

  const commit = () => {
    const a = actorRef.current;
    const activeStride = ["follow", "wander", "climb", "burst", "vault", "panic", "hop", "beehunt"].includes(a.state) ? 1 : 0;
    const stride = Math.sin(a.posePhase) * (a.state === "burst" || a.state === "vault" ? 10 : a.state === "climb" ? 4 : a.state === "panic" ? 8 : a.state === "hop" ? 9 : activeStride ? 7 : 0);
    const bob = ["follow", "wander", "burst", "vault", "panic", "hop", "beehunt"].includes(a.state)
      ? Math.sin(a.posePhase * 2) * (a.state === "burst" || a.state === "vault" ? 3 : 1.8)
      : a.state === "lookdown"
        ? Math.sin(a.posePhase * 1.6) * 0.6
        : 0;
    const armSwing = Math.sin(a.posePhase) * (["burst", "panic", "vault", "hop"].includes(a.state) ? 10 : 6);
    const headTilt = (a.state === "lookdown" || a.state === "read") ? 20 : a.state === "settle" ? -8 : a.state === "lean" ? -16 : a.state === "panic" ? Math.sin(a.posePhase * 4) * 10 : 0;
    const bodyTilt = a.state === "fall" ? 22 : a.state === "climb" ? -10 : a.state === "burst" ? -8 : a.state === "lean" ? -10 : 0;
    const breathe = a.state === "lay" ? Math.sin(a.posePhase * 0.6) * 1.2 : 0;
    setRenderState({
      x: a.x,
      y: a.y,
      facing: a.facing,
      state: a.state,
      pose: { stride, bob, armSwing, headTilt, bodyTilt, breathe },
      visible: a.visible,
      beeX: a.bee.x,
      beeY: a.bee.y,
      beePhase: a.bee.phase,
      beeVisible: a.bee.visible,
    });
  };

  useEffect(() => {
    const onMouseMove = (event) => {
      const a = actorRef.current;
      a.mouseX = event.clientX;
      a.mouseY = event.clientY;
      a.lastMouseMove = performance.now();
      if (a.entered && a.visible && a.state !== "fall") {
        a.state = "follow";
        a.target = { x: event.clientX - ACTOR_WIDTH / 2, y: event.clientY - ACTOR_HEIGHT * 0.62 };
        a.platform = null;
      }
    };

    const onScroll = () => {
      const a = actorRef.current;
      const now = performance.now();
      const nextY = window.scrollY;
      const dt = now - a.lastTick;
      a.scrollSpeed = getScrollSpeed(a.scrollY, nextY, dt);
      a.scrollY = nextY;
      if (a.entered && a.visible && a.state !== "fall" && a.scrollSpeed > 1.7) {
        a.state = "fall";
        a.vy = -4;
        a.vx = (Math.random() > 0.5 ? -1 : 1) * (3 + Math.random() * 2);
        a.platform = null;
        a.currentPlatform = null;
        a.behaviorUntil = now + 900;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", commit);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", commit);
    };
  }, []);

  useEffect(() => {
    const tick = (now) => {
      const a = actorRef.current;
      const dt = clamp((now - a.lastTick) / 16.666, 0.5, 2.2);
      a.lastTick = now;
      const heroBottom = getHeroBottom();
      const platforms = getPlatforms();
      const viewportFloor = getFloorY();
      const cursorMoving = now - a.lastMouseMove < FOLLOW_STOP_MS;
      const leftHero = heroBottom < window.innerHeight - HERO_BUFFER;

      if (leftHero && !a.entered) {
        a.entered = true;
        a.visible = true;
        a.state = "enter";
        a.x = -ACTOR_WIDTH;
        a.y = viewportFloor;
        a.target = { x: Math.min(140, window.innerWidth * 0.18), y: viewportFloor };
      }

      if (!a.entered) {
        a.visible = false;
        commit();
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      if (a.currentPlatform) {
        const stillVisible = platforms.find((p) => p.id === a.currentPlatform.id)
          || platforms.find((p) => Math.abs(p.left - a.currentPlatform.left) < 4 && Math.abs(p.top - a.currentPlatform.top) < 4 && Math.abs(p.width - a.currentPlatform.width) < 4);
        a.currentPlatform = stillVisible || null;
      }

      a.bee.visible = a.visible;
      if (a.bee.visible) {
        if (now > a.bee.nextTurnAt || Math.abs(a.bee.targetX - a.bee.x) < 26 || Math.abs(a.bee.targetY - a.bee.y) < 18) {
          a.bee.targetX = clamp(50 + Math.random() * (window.innerWidth - 100), 26, window.innerWidth - 26);
          a.bee.targetY = clamp(70 + Math.random() * Math.max(120, window.innerHeight * 0.45), 54, Math.max(80, viewportFloor - 180));
          a.bee.nextTurnAt = now + 500 + Math.random() * 1100;
        }
        a.bee.vx += (a.bee.targetX - a.bee.x) * 0.014 * dt;
        a.bee.vy += (a.bee.targetY - a.bee.y) * 0.018 * dt;
        a.bee.vx *= 0.92;
        a.bee.vy *= 0.92;
        a.bee.x = clamp(a.bee.x + clamp(a.bee.vx, -5.2, 5.2) * dt, 18, window.innerWidth - 18);
        a.bee.y = clamp(a.bee.y + clamp(a.bee.vy, -4.2, 4.2) * dt + Math.sin(now / 140) * 0.5, 46, Math.max(80, viewportFloor - 150));
        a.bee.phase += 0.32 * dt;
      }

      if (a.state === "enter") {
        const tx = a.target?.x ?? 120;
        a.facing = 1;
        a.x += (tx - a.x) * 0.09 * dt + 0.8 * dt;
        a.y = viewportFloor;
        a.posePhase += 0.28 * dt;
        if (Math.abs(tx - a.x) < 6) {
          a.state = cursorMoving ? "follow" : "wander";
          a.nextBehaviorAt = now + 700;
        }
      } else if (a.state === "follow") {
        const tx = clamp(a.mouseX - ACTOR_WIDTH * 0.5, 0, window.innerWidth - ACTOR_WIDTH);
        const ty = clamp(a.mouseY - ACTOR_HEIGHT * 0.62, 60, viewportFloor);
        const dx = tx - a.x;
        const dy = ty - a.y;
        a.vx += dx * 0.032 * dt;
        a.vy += dy * 0.024 * dt;
        a.vx *= 0.84;
        a.vy *= 0.82;
        a.x = clamp(a.x + clamp(a.vx, -9, 9) * dt, 0, window.innerWidth - ACTOR_WIDTH);
        a.y = clamp(a.y + clamp(a.vy, -8, 8) * dt, 40, viewportFloor);
        a.facing = dx >= 0 ? 1 : -1;
        a.posePhase += 0.34 * dt;
        a.currentPlatform = null;
        if (!cursorMoving) {
          a.state = "beehunt";
          a.nextBehaviorAt = now + 120;
        }
      } else if (a.state === "beehunt") {
        const chase = chooseBeeTarget(platforms, a.bee, a.y);
        a.platform = chase.platform;
        a.target = chase.target;
        const dx = (a.target?.x ?? a.x) - a.x;
        const dy = (a.target?.y ?? a.y) - a.y;
        a.vx += Math.sign(dx) * 0.6 * dt;
        a.vx *= 0.9;
        a.vy += dy * 0.08 * dt;
        a.vy *= 0.84;
        a.x = clamp(a.x + clamp(a.vx, -6.8, 6.8) * dt, 0, window.innerWidth - ACTOR_WIDTH);
        a.y = clamp(a.y + clamp(a.vy, -4.8, 4.8) * dt, 40, viewportFloor);
        a.facing = a.bee.x >= a.x ? 1 : -1;
        a.posePhase += 0.34 * dt;
        if (a.platform && Math.abs(dx) < 18) {
          a.state = chase.mode;
        } else if (!a.platform && Math.abs(dx) < 22 && Math.abs(a.bee.y - a.y) < 120) {
          a.nextBehaviorAt = now + 80;
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "wander") {
        const current = { x: a.x, y: a.y };
        if (!a.target || now > a.nextBehaviorAt || distance(current, a.target) < 12) {
          const platform = chooseBehaviorPlatform(platforms);
          if (platform && Math.random() < 0.8) {
            a.platform = platform;
            a.memoryPlatform = platform;
            a.target = platformAnchor(platform, Math.random() > 0.5 ? "left" : "right");
            a.state = canStepToPlatform(a.y, platform) ? "climb" : "vault";
            a.nextBehaviorAt = now + 900;
          } else {
            a.target = makeGroundTarget(Math.random() * (window.innerWidth - ACTOR_WIDTH));
            a.nextBehaviorAt = now + 800 + Math.random() * 1000;
          }
        }

        const dx = (a.target?.x ?? a.x) - a.x;
        const dy = (a.target?.y ?? a.y) - a.y;
        a.vx += Math.sign(dx) * 0.42 * dt;
        a.vx *= 0.88;
        a.vy += dy * 0.08 * dt;
        a.vy *= 0.82;
        a.x = clamp(a.x + clamp(a.vx, -4.6, 4.6) * dt, 0, window.innerWidth - ACTOR_WIDTH);
        a.y = clamp(a.y + clamp(a.vy, -4, 4) * dt, 40, viewportFloor);
        a.facing = dx >= 0 ? 1 : -1;
        a.posePhase += 0.24 * dt;

        if (cursorMoving) a.state = "follow";
      } else if (a.state === "climb") {
        const tx = a.target?.x ?? a.x;
        const ty = a.target?.y ?? a.y;
        const dx = tx - a.x;
        const dy = ty - a.y;
        a.facing = dx >= 0 ? 1 : -1;
        a.x += dx * 0.14 * dt;
        a.y += dy * 0.18 * dt;
        a.posePhase += 0.22 * dt;
        if (Math.abs(dx) < 5 && Math.abs(dy) < 5) {
          a.currentPlatform = a.platform;
          const platformId = a.currentPlatform?.id;
          if (platformId && !visitedTabsRef.current.has(platformId)) {
            visitedTabsRef.current.add(platformId);
            a.state = "read";
            a.behaviorUntil = now + 1000;
          } else {
            a.state = "beehunt";
            a.nextBehaviorAt = now + 60;
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "read") {
        a.x = lerp(a.x, a.target?.x ?? a.x, 0.16 * dt);
        a.y = lerp(a.y, a.target?.y ?? a.y, 0.16 * dt);
        a.posePhase += 0.07 * dt;
        if (now > a.behaviorUntil) {
          a.state = "beehunt";
          a.nextBehaviorAt = now + 60;
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "sit") {
        a.x = lerp(a.x, a.target?.x ?? a.x, 0.12 * dt);
        a.y = lerp(a.y, a.target?.y ?? a.y, 0.12 * dt);
        a.posePhase += 0.06 * dt;
        if (now > a.behaviorUntil) {
          a.state = "read";
          a.behaviorUntil = now + 700;
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "lookdown") {
        a.x = lerp(a.x, a.target?.x ?? a.x, 0.08 * dt);
        a.y = lerp(a.y, a.target?.y ?? a.y, 0.08 * dt);
        a.posePhase += 0.08 * dt;
        if (now > a.behaviorUntil) {
          a.state = "panic";
          a.behaviorUntil = now + 1000;
          const nextTab = chooseNextTab(platforms, a.x + ACTOR_WIDTH / 2);
          if (nextTab && Math.random() < 0.65) {
            a.platform = nextTab;
            a.target = platformAnchor(nextTab, Math.random() > 0.5 ? "left" : "right");
          } else {
            const panicDrift = Math.random() > 0.5 ? 110 : -110;
            a.target = chooseNearbyGroundPoint(a.currentPlatform);
            a.target.x = clamp(a.target.x + panicDrift * 0.35, 0, window.innerWidth - ACTOR_WIDTH);
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "panic") {
        const dx = (a.target?.x ?? a.x) - a.x;
        const dy = (a.target?.y ?? a.y) - a.y;
        a.vx += Math.sign(dx) * 0.78 * dt;
        a.vx *= 0.9;
        a.vy += dy * 0.1 * dt;
        a.vy *= 0.84;
        a.x = clamp(a.x + clamp(a.vx, -8.2, 8.2) * dt, 0, window.innerWidth - ACTOR_WIDTH);
        a.y = clamp(a.y + clamp(a.vy, -4.2, 4.2) * dt, 26, viewportFloor);
        a.facing = dx >= 0 ? 1 : -1;
        a.posePhase += 0.5 * dt;
        if (now > a.behaviorUntil || Math.abs(dx) < 12) {
          if (a.currentPlatform) {
            a.state = "lean";
            a.behaviorUntil = now + 900;
            const settleX = clamp(a.currentPlatform.right - ACTOR_WIDTH - 10, 0, window.innerWidth - ACTOR_WIDTH);
            a.target = { x: settleX, y: getPlatformStandY(a.currentPlatform) };
            a.facing = -1;
          } else {
            a.state = "lay";
            a.currentPlatform = null;
            a.target = chooseNearbyGroundPoint(a.memoryPlatform);
            a.x = lerp(a.x, a.target.x, 0.3);
            a.y = viewportFloor;
            a.behaviorUntil = now + 2100 + Math.random() * 1600;
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "lean") {
        a.x = lerp(a.x, a.target?.x ?? a.x, 0.2 * dt);
        a.y = lerp(a.y, a.target?.y ?? a.y, 0.16 * dt);
        a.posePhase += 0.06 * dt;
        if (now > a.behaviorUntil) {
          const platformId = a.currentPlatform?.id;
          if (platformId && !visitedTabsRef.current.has(platformId)) {
            visitedTabsRef.current.add(platformId);
            a.state = "read";
            a.behaviorUntil = now + 450;
          } else {
            a.state = "beehunt";
            a.nextBehaviorAt = now + 60;
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "settle") {
        a.x = lerp(a.x, a.target?.x ?? a.x, 0.18 * dt);
        a.y = lerp(a.y, a.target?.y ?? a.y, 0.16 * dt);
        a.posePhase += 0.05 * dt;
        if (now > a.behaviorUntil) {
          if (Math.random() < 0.45) {
            a.state = "lay";
            a.target = chooseNearbyGroundPoint(a.currentPlatform || a.memoryPlatform);
            a.currentPlatform = null;
            a.behaviorUntil = now + 2200 + Math.random() * 1800;
          } else {
            a.state = "beehunt";
            a.behaviorUntil = now + 1000;
            const burstBias = a.currentPlatform
              ? clamp((a.currentPlatform.left + a.currentPlatform.right) / 2 + (Math.random() > 0.5 ? 110 : -110), 0, window.innerWidth - ACTOR_WIDTH)
              : clamp(a.x + (Math.random() > 0.5 ? 140 : -140), 0, window.innerWidth - ACTOR_WIDTH);
            a.target = {
              x: burstBias,
              y: a.currentPlatform ? getPlatformStandY(a.currentPlatform) : viewportFloor,
            };
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "lay") {
        const targetX = a.target?.x ?? a.x;
        a.x = lerp(a.x, targetX, 0.08 * dt);
        a.y = lerp(a.y, viewportFloor, 0.18 * dt);
        a.vx = 0;
        a.vy = 0;
        a.posePhase += 0.08 * dt;
        if (now > a.behaviorUntil) {
          a.state = "hop";
          a.behaviorUntil = now + 520;
          const jumpPlatform = chooseBehaviorPlatform(platforms);
          if (jumpPlatform) {
            a.platform = jumpPlatform;
            a.target = canStepToPlatform(viewportFloor, jumpPlatform)
              ? platformAnchor(jumpPlatform, Math.random() > 0.5 ? "left" : "right")
              : makeGroundTarget(jumpPlatform.centerX - ACTOR_WIDTH / 2);
          } else {
            a.target = makeGroundTarget(a.x + (Math.random() > 0.5 ? 160 : -160));
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "hop") {
        const dx = (a.target?.x ?? a.x) - a.x;
        a.facing = dx >= 0 ? 1 : -1;
        a.vx += Math.sign(dx) * 0.9 * dt;
        a.vx *= 0.94;
        a.x = clamp(a.x + clamp(a.vx, -9, 9) * dt, 0, window.innerWidth - ACTOR_WIDTH);
        a.y = clamp(viewportFloor - 12 - Math.abs(Math.sin(a.posePhase * 0.8)) * 18, 18, viewportFloor);
        a.posePhase += 0.62 * dt;
        if (now > a.behaviorUntil || Math.abs(dx) < 16) {
          if (a.platform && canStepToPlatform(viewportFloor, a.platform)) {
            a.state = "climb";
            a.target = platformAnchor(a.platform, Math.random() > 0.5 ? "left" : "right");
          } else {
            a.state = "beehunt";
            a.target = makeGroundTarget(a.x + (Math.random() > 0.5 ? 120 : -120));
            a.behaviorUntil = now + 700;
          }
          a.y = viewportFloor;
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "burst") {
        const dx = (a.target?.x ?? a.x) - a.x;
        const dy = (a.target?.y ?? a.y) - a.y;
        a.vx += Math.sign(dx) * 0.92 * dt;
        a.vx *= 0.94;
        a.vy += dy * 0.1 * dt;
        a.vy *= 0.86;
        a.x = clamp(a.x + clamp(a.vx, -9.5, 9.5) * dt, 0, window.innerWidth - ACTOR_WIDTH);
        a.y = clamp(a.y + clamp(a.vy, -4.2, 4.2) * dt, 24, viewportFloor);
        a.facing = dx >= 0 ? 1 : -1;
        a.posePhase += 0.48 * dt;
        if (now > a.behaviorUntil || Math.abs(dx) < 16) {
          const nextPlatform = chooseBehaviorPlatform(platforms);
          if (nextPlatform && Math.random() < 0.7) {
            a.platform = nextPlatform;
            a.state = canStepToPlatform(a.y, nextPlatform) ? "climb" : "vault";
            a.target = platformAnchor(nextPlatform, Math.random() > 0.5 ? "left" : "right");
          } else {
            a.state = "beehunt";
            a.currentPlatform = null;
            a.platform = null;
            a.nextBehaviorAt = now + 80;
            a.target = null;
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "vault") {
        const tx = a.target?.x ?? a.x;
        const dx = tx - a.x;
        a.facing = dx >= 0 ? 1 : -1;
        a.vx += Math.sign(dx) * 0.8 * dt;
        a.vx *= 0.95;
        a.vy = -Math.abs(Math.sin(a.posePhase * 0.4)) * 0.3;
        a.x = clamp(a.x + clamp(a.vx, -8.6, 8.6) * dt, 0, window.innerWidth - ACTOR_WIDTH);
        a.y = clamp(lerp(a.y, viewportFloor - 20 - Math.abs(Math.sin(a.posePhase * 0.5)) * 12, 0.24 * dt), 18, viewportFloor);
        a.posePhase += 0.52 * dt;
        if (Math.abs(dx) < 10) {
          a.y = viewportFloor;
          if (a.platform && canStepToPlatform(viewportFloor, a.platform)) {
            a.state = "climb";
            a.target = platformAnchor(a.platform, Math.random() > 0.5 ? "left" : "right");
          } else {
            a.state = "beehunt";
            a.platform = null;
            a.currentPlatform = null;
            a.target = null;
            a.nextBehaviorAt = now + 150;
          }
        }
        if (cursorMoving) a.state = "follow";
      } else if (a.state === "fall") {
        a.vy += GRAVITY * dt;
        a.x = clamp(a.x + a.vx * dt, -ACTOR_WIDTH, window.innerWidth);
        a.y += a.vy * dt;
        a.posePhase += 0.22 * dt;
        if (a.y > window.innerHeight + 40) {
          a.state = "recover";
          a.visible = false;
          a.behaviorUntil = now + 700;
        }
      } else if (a.state === "recover") {
        if (now > a.behaviorUntil) {
          a.visible = true;
          a.x = Math.random() > 0.5 ? -ACTOR_WIDTH : window.innerWidth + 10;
          a.y = viewportFloor;
          a.facing = a.x < 0 ? 1 : -1;
          a.target = { x: clamp(window.innerWidth * (0.2 + Math.random() * 0.6), 40, window.innerWidth - ACTOR_WIDTH - 40), y: viewportFloor };
          a.state = "enter";
        }
      }

      refreshRef.current += dt;
      if (refreshRef.current > 0.75) {
        refreshRef.current = 0;
        commit();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const style = useMemo(
    () => ({
      transform: `translate3d(${renderState.x}px, ${renderState.y}px, 0)`,
      opacity: renderState.visible ? 1 : 0,
    }),
    [renderState.x, renderState.y, renderState.visible]
  );

  return (
    <div className="mascot-layer" aria-hidden="true">
      <div
        className="bee-actor"
        style={{ transform: `translate3d(${renderState.beeX}px, ${renderState.beeY}px, 0)`, opacity: renderState.beeVisible ? 1 : 0 }}
      >
        <BeeFigure phase={renderState.beePhase} />
      </div>
      <div className={`mascot-actor mascot-${renderState.state}`} style={style}>
        <MascotFigure state={renderState.state === 'read' ? 'lookdown' : renderState.state} facing={renderState.facing} pose={renderState.pose} />
      </div>
    </div>
  );
}
