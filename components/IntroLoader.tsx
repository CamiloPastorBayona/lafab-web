"use client";

// Loader de LaFab (marca de muebles): sobre un fondo oscuro se ENCIENDE una luz
// cálida, se DIBUJA un sofá en línea dorada y aparece el logo; luego se revela el
// sitio. Corre en cada cambio de página.

import {
  type CSSProperties,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { UPLOADS } from "@/lib/cms";
import { navidadVigente } from "@/lib/navidad";

const LOGO = `${UPLOADS}/2026/11/lafab-blanco-600.webp`;
const AUDIO_SRC = "/audiologo.mp3";
// Mismo audiologo con una capa de cascabeles encima, para diciembre. Es una
// grabación real de cascabeles (Pixabay, licencia de uso comercial sin
// atribución), estirada un 26 % para que su sacudida de 120 por minuto calce
// con los 95 del audiologo, y con la fase corrida para que el primer golpe
// caiga en el primer acento de la música, y mezclada 22 dB por debajo. La
// pieza de marca no se toca: el
// 1 de enero vuelve sola a sonar el archivo de siempre.
const AUDIO_SRC_NAVIDAD = "/audiologo-navidad.mp3";

function fuenteAudio() {
  return navidadVigente() ? AUDIO_SRC_NAVIDAD : AUDIO_SRC;
}
const HOME_PATHS = new Set(["/", "/inicio"]);
// Era 4540. La capa es opaca y a pantalla completa, así que Google medía el
// texto del propio loader como el LCP de la portada: 3,7 s en móvil, con el
// hero ya pintado debajo sin que nadie lo viera.
const LAMP_INTRO_DURATION_MS = 2200;
const QUICK_INTRO_DURATION_MS = 900;
const AUDIO_START_GUARD_MS = 1200;
// Si nadie toca la pantalla, la intro sigue sola. Sin esto la portada se queda
// en negro indefinidamente para quien no adivina que hay que hacer clic:
// comprobado, a los 10 s la capa seguía ahí. Eran 3500 ms, que sumados a la
// animación dejaban la portada tapada 5,3 s medidos.
const ESPERA_MAX_SIN_GESTO_MS = 900;

// ---- Audiologo ----------------------------------------------------------
// Objetivo: el home empieza con una lámpara apagada. El primer tap/click del
// usuario enciende la escena y dispara el audiologo dentro de un gesto real.
let audioEl: HTMLAudioElement | null = null;
let lampIntroSeenInRuntime = false;
// El loader es un saludo de marca, no una cortina en cada clic: se muestra una
// vez por sesión. Antes tapaba la pantalla 2 segundos en CADA navegación.
let introShownInRuntime = false;
type LoaderState = "ready" | "playing" | "waiting-for-sound";

function prepareAudio(audio: HTMLAudioElement) {
  audio.volume = 1;
  // "auto" se bajaba los 237 KB del audiologo durante la carga inicial,
  // compitiendo con el hero, para un sonido que solo suena si el visitante
  // toca la pantalla. Se carga dentro de ese gesto, que es donde se reproduce.
  audio.preload = "none";
}

function getAudio() {
  if (!audioEl) {
    audioEl = new Audio(fuenteAudio());
    prepareAudio(audioEl);
  }
  return audioEl;
}

function resetAudio(audio: HTMLAudioElement) {
  audio.pause();
  try {
    audio.currentTime = 0;
  } catch {
    // Safari puede impedir currentTime antes de tener metadata; play() sigue funcionando.
  }
}

function playAudiologoFromStart() {
  const audio = getAudio();
  resetAudio(audio);
  audio.muted = false;
  return audio.play();
}

function stopAudiologo() {
  if (!audioEl) return;
  resetAudio(audioEl);
}

function isHomePath(pathname: string) {
  return HOME_PATHS.has(pathname);
}

function setAudioStatus(status: "playing" | "played" | "blocked") {
  (window as unknown as Record<string, string>).__lafabAudiologo = status;
}

// La lámpara aparece en la primera carga de CADA sesión (no se persiste entre
// recargas): así el primer loader SIEMPRE trae la lámpara, que es la que enciende
// el sonido dentro de un gesto real. En navegación interna (SPA) no se repite.
function hasSeenLampIntro() {
  return lampIntroSeenInRuntime;
}

function markLampIntroSeen() {
  lampIntroSeenInRuntime = true;
}

export default function IntroLoader() {
  const pathname = usePathname();
  const isHome = isHomePath(pathname);
  const [visible, setVisible] = useState(true);
  const [loaderState, setLoaderState] = useState<LoaderState>("ready");
  const [showLampIntro, setShowLampIntro] = useState(false);
  const [loaderDurationMs, setLoaderDurationMs] = useState(QUICK_INTRO_DURATION_MS);
  const [cycle, setCycle] = useState(0);
  // Igual que el resto de la decoración: la vigencia se mira en el navegador,
  // no al generar la página, porque las páginas se sirven cacheadas.
  const [navidad, setNavidad] = useState(false);

  const loaderRef = useRef<HTMLDivElement | null>(null);
  const homeSoundPrimedRef = useRef(false);
  const runIdRef = useRef(0);
  const soundStartInFlightRef = useRef(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearScheduledHide = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const finishRun = useCallback(
    (runId: number) => {
      if (runIdRef.current !== runId) return;
      clearScheduledHide();
      setVisible(false);
    },
    [clearScheduledHide]
  );

  const scheduleHide = useCallback(
    (runId: number, durationMs: number) => {
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      hideTimerRef.current = setTimeout(() => finishRun(runId), reduce ? 800 : durationMs);
    },
    [finishRun]
  );

  const startVisualLoader = useCallback(
    (runId: number, withLampIntro = false) => {
      const durationMs = withLampIntro ? LAMP_INTRO_DURATION_MS : QUICK_INTRO_DURATION_MS;
      clearScheduledHide();
      setLoaderDurationMs(durationMs);
      setCycle((current) => current + 1);
      setLoaderState("playing");
      scheduleHide(runId, durationMs);
    },
    [clearScheduledHide, scheduleHide]
  );

  const playHomeSound = useCallback(() => {
    if (soundStartInFlightRef.current) return;
    soundStartInFlightRef.current = true;

    setAudioStatus("playing");
    const releaseGuard = window.setTimeout(() => {
      soundStartInFlightRef.current = false;
    }, AUDIO_START_GUARD_MS);

    void playAudiologoFromStart()
      .then(() => {
        setAudioStatus("played");
      })
      .catch(() => {
        setAudioStatus("blocked");
      })
      .finally(() => {
        window.clearTimeout(releaseGuard);
        soundStartInFlightRef.current = false;
      });
  }, []);

  const startHomeSoundAndLoader = useCallback(
    (runId: number) => {
      // El play() se invoca dentro del gesto real del usuario y la animación
      // arranca en el mismo frame para que luz + audiologo entren juntos.
      startVisualLoader(runId, true);
      playHomeSound();
    },
    [playHomeSound, startVisualLoader]
  );

  useEffect(() => {
    if (navidadVigente()) setNavidad(true);
  }, []);

  useEffect(() => {
    // El audiologo pesa casi medio mega y solo suena en el home: no tiene
    // sentido descargarlo en una ficha de producto.
    if (isHomePath(window.location.pathname)) {
      getAudio().load();
    }

    return () => {
      clearScheduledHide();
    };
  }, [clearScheduledHide]);

  useEffect(() => {
    const primeHomeSoundFromLink = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || !isHomePath(url.pathname)) return;

      homeSoundPrimedRef.current = true;
      playHomeSound();

      if (isHomePath(window.location.pathname)) {
        const runId = runIdRef.current + 1;
        runIdRef.current = runId;
        setVisible(true);
        setLoaderState("ready");
        startVisualLoader(runId);
      }
    };

    document.addEventListener("pointerdown", primeHomeSoundFromLink, { capture: true });

    return () => {
      document.removeEventListener("pointerdown", primeHomeSoundFromLink, { capture: true });
    };
  }, [playHomeSound, startVisualLoader]);

  useEffect(() => {
    const runId = runIdRef.current + 1;
    runIdRef.current = runId;
    soundStartInFlightRef.current = false;

    // Ya se mostró en esta sesión: la navegación interna entra directo, sin
    // pantalla negra. La excepción es volver al home desde un enlace, donde el
    // usuario ya disparó el audiologo y el loader lo acompaña.
    const volviendoAlHomeConSonido =
      isHomePath(pathname) && homeSoundPrimedRef.current;
    if (introShownInRuntime && !volviendoAlHomeConSonido) {
      clearScheduledHide();
      setVisible(false);
      return;
    }
    introShownInRuntime = true;

    clearScheduledHide();
    setVisible(true);
    setLoaderState("ready");

    if (volviendoAlHomeConSonido) {
      homeSoundPrimedRef.current = false;
      setShowLampIntro(false);
      markLampIntroSeen();
      startVisualLoader(runId);
    } else if (isHomePath(pathname)) {
      const shouldShowLampIntro = !hasSeenLampIntro();
      setShowLampIntro(shouldShowLampIntro);

      if (shouldShowLampIntro) {
        setLoaderDurationMs(LAMP_INTRO_DURATION_MS);
        setCycle((current) => current + 1);
        setLoaderState("waiting-for-sound");
      } else {
        playHomeSound();
        startVisualLoader(runId);
      }
    } else {
      homeSoundPrimedRef.current = false;
      setShowLampIntro(false);
      stopAudiologo();
      startVisualLoader(runId);
    }

    return () => {
      clearScheduledHide();
    };
  }, [pathname, clearScheduledHide, playHomeSound, startVisualLoader]);

  const isWaitingForSound = loaderState === "waiting-for-sound";
  const isPlaying = loaderState === "playing";

  const handleSoundGesture = useCallback(() => {
    if (!isHome || loaderState !== "waiting-for-sound") return;
    if (soundStartInFlightRef.current) return;

    const runId = runIdRef.current + 1;
    runIdRef.current = runId;
    markLampIntroSeen();
    startHomeSoundAndLoader(runId);
  }, [isHome, loaderState, startHomeSoundAndLoader]);

  const handleSoundKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    handleSoundGesture();
  };

  // Nadie debería tener que descubrir que hay que tocar la pantalla para que
  // el sitio aparezca. Si no hay gesto, la intro continúa sin sonido.
  useEffect(() => {
    if (!isWaitingForSound) return;
    const t = setTimeout(() => {
      const runId = runIdRef.current + 1;
      runIdRef.current = runId;
      markLampIntroSeen();
      setShowLampIntro(false);
      startVisualLoader(runId);
    }, ESPERA_MAX_SIN_GESTO_MS);
    return () => clearTimeout(t);
  }, [isWaitingForSound, startVisualLoader]);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader || !isWaitingForSound) return;

    const onNativeGesture = () => handleSoundGesture();
    loader.addEventListener("mousedown", onNativeGesture);
    loader.addEventListener("pointerdown", onNativeGesture);
    loader.addEventListener("touchstart", onNativeGesture, { passive: true });

    return () => {
      loader.removeEventListener("mousedown", onNativeGesture);
      loader.removeEventListener("pointerdown", onNativeGesture);
      loader.removeEventListener("touchstart", onNativeGesture);
    };
  }, [handleSoundGesture, isWaitingForSound]);

  if (!visible) return null;

  const loaderStyle = {
    "--lf-loader-duration": `${loaderDurationMs}ms`,
  } as CSSProperties;

  return (
    <div
      ref={loaderRef}
      key={cycle}
      className={`lf-loader fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-ink ${
        isPlaying ? "lf-loader--playing pointer-events-none" : "lf-loader--ready"
      } ${showLampIntro ? "lf-loader--with-lamp" : "lf-loader--without-lamp lf-loader--quick"} ${isWaitingForSound ? "lf-loader--waiting cursor-pointer" : ""}`}
      style={loaderStyle}
      aria-hidden={isWaitingForSound ? undefined : true}
      aria-label={isWaitingForSound ? "Encender intro sonora de LaFab" : undefined}
      role={isWaitingForSound ? "button" : undefined}
      tabIndex={isWaitingForSound ? 0 : undefined}
      onClick={handleSoundGesture}
      onPointerDown={handleSoundGesture}
      onTouchStart={handleSoundGesture}
      onKeyDown={handleSoundKeyDown}
    >
      {/* Luz/lámpara solo en el loader principal (primera carga). En los demás
          loaders queda únicamente el logo de LaFab sobre el fondo oscuro. */}
      {showLampIntro ? (
        <>
          <span className="lf-loader-wash" />
          <span className="lf-loader-glow" />
          <span className="lf-lamp-beam" />
        </>
      ) : null}

      <div className="lf-loader-stage">
        {showLampIntro ? (
          <div className="lf-lamp" aria-hidden>
            <span className="lf-lamp-cable" />
            <svg
              className="lf-lamp-shade"
              viewBox="0 0 120 70"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M42 12 H78" />
              <path d="M32 16 L18 56 H102 L88 16 Z" />
              <path d="M28 56 H92" />
            </svg>
            <span className="lf-lamp-bulb" />
          </div>
        ) : null}

        {showLampIntro && isWaitingForSound ? (
          <span className="lf-loader-prompt text-xs font-medium uppercase text-white/60">
            Toca para encender
          </span>
        ) : null}

        <div className="lf-loader-brand flex flex-col items-center px-6">
          {/* Logo iluminado */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="LaFab" className="lf-loader-logo h-8 w-auto md:h-10" />

          {showLampIntro ? (
            <>
              {/* Sofá que se dibuja en línea dorada, y en diciembre una
                  guirnalda colgada encima, en el mismo trazo.

                  Hubo tres intentos de poner un arbolito aquí y los tres se
                  veían de ícono barato: un árbol dibujado a mano con paths no
                  aguanta al lado de un sofá que sí está bien dibujado. La
                  guirnalda son dos curvas y unos círculos, formas que sí
                  salen limpias, y además repite las luces del header. */}
              <svg
                className="lf-sofa mt-7 w-[220px] md:w-[260px]"
                viewBox="0 0 240 120"
                fill="none"
                stroke="#CABBA0"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* respaldo + brazos */}
                <path className="lf-sofa-line" style={{ animationDelay: "0.45s" }} d="M26 86 L26 54 Q26 40 42 40 L198 40 Q214 40 214 54 L214 86" />
                {/* base */}
                <path className="lf-sofa-line" style={{ animationDelay: "0.7s" }} d="M20 86 L220 86" />
                {/* línea del asiento */}
                <path className="lf-sofa-line" style={{ animationDelay: "0.95s" }} d="M40 66 Q120 60 200 66" />
                {/* división de cojines */}
                <path className="lf-sofa-line" style={{ animationDelay: "1.25s" }} d="M120 66 L120 44" />
                {/* patas */}
                <path className="lf-sofa-line" style={{ animationDelay: "1.55s" }} d="M44 86 L40 100" />
                <path className="lf-sofa-line" style={{ animationDelay: "1.55s" }} d="M196 86 L200 100" />

                {navidad && (
                  <>
                    {/* El cable, colgando de lado a lado por encima del sofá */}
                    <path
                      className="lf-guirnalda-line"
                      style={{ animationDelay: "0.5s" }}
                      strokeWidth="1.6"
                      d="M8 8 Q120 32 232 8"
                    />
                    {/* Los hilos. Cuelgan de puntos calculados sobre la curva
                        del cable, no a ojo. La bombilla más baja queda en
                        y=29,6 y el espaldar del sofá empieza en 40: diez
                        unidades de aire. Antes el cable colgaba hasta 44 y las
                        del centro casi tocaban el mueble. */}
                    <g className="lf-guirnalda-line" style={{ animationDelay: "0.85s" }} strokeWidth="1.4">
                      <path d="M30.4 12.3 L30.4 17.3" />
                      <path d="M64 17 L64 22" />
                      <path d="M97.6 19.5 L97.6 24.5" />
                      <path d="M142.4 19.5 L142.4 24.5" />
                      <path d="M176 17 L176 22" />
                      <path d="M209.6 12.3 L209.6 17.3" />
                    </g>
                    {/* Las bombillas. Empiezan apagadas y se encienden
                        desfasadas, igual que las del header. */}
                    <g fill="#f2d9ae" stroke="none">
                      <circle className="lf-guirnalda-luz" style={{ animationDelay: "1s" }} cx="30.4" cy="19.8" r="2.6" />
                      <circle className="lf-guirnalda-luz" style={{ animationDelay: "1.6s" }} cx="64" cy="24.5" r="2.6" />
                      <circle className="lf-guirnalda-luz" style={{ animationDelay: "2.2s" }} cx="97.6" cy="27" r="2.6" />
                      <circle className="lf-guirnalda-luz" style={{ animationDelay: "1.3s" }} cx="142.4" cy="27" r="2.6" />
                      <circle className="lf-guirnalda-luz" style={{ animationDelay: "1.9s" }} cx="176" cy="24.5" r="2.6" />
                      <circle className="lf-guirnalda-luz" style={{ animationDelay: "2.5s" }} cx="209.6" cy="19.8" r="2.6" />
                    </g>
                  </>
                )}
              </svg>

              <span className="lf-loader-line mt-6 h-px w-24 bg-gold" />
              <span className="lf-loader-tag mt-4 text-[10px] uppercase tracking-[0.18em] text-white/60 sm:text-[11px] sm:tracking-[0.28em]">
                diseño y fábrica de muebles
              </span>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
