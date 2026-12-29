import { useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true }); // phone address bar showing/hiding must not restart every animation

/* ---------- motion mode ----------
 * full = every animation. lite = gentle fades and line draws only (no pins, no smooth-scroll hijack).
 * Phones with "remove animations / battery saver" report reduced motion, so they start in lite mode,
 * and the Motion button (menu) lets the visitor switch to full. The choice is remembered. */
const SYSTEM_RM =
  typeof matchMedia !== "undefined" &&
  matchMedia("(prefers-reduced-motion: reduce)").matches;
const saved = (() => {
  try {
    return localStorage.getItem("motion");
  } catch {
    return null;
  }
})();
export const MOTION =
  saved === "full" || saved === "lite" ? saved : SYSTEM_RM ? "lite" : "full";
export const RM = MOTION === "lite";
export const setMotion = (m) => {
  try {
    localStorage.setItem("motion", m);
  } catch {
    /* ignore */
  }
  location.reload();
};

const $$ = (s) => gsap.utils.toArray(s);
const $ = (s) => document.querySelector(s);

/** Lenis smooth scroll driven by GSAP's ticker (keeps ScrollTrigger in sync). Locked until `ready`. Off in lite mode. */
export function useLenis(ready) {
  const [lenis, setLenis] = useState(null);
  useEffect(() => {
    if (RM) return;
    const l = new Lenis({ lerp: 0.065, wheelMultiplier: 0.78 });
    l.stop();
    l.on("scroll", ScrollTrigger.update);
    const tick = (t) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      setLenis(null);
    };
  }, []);
  useEffect(() => {
    if (lenis && ready) {
      lenis.start();
      document.body.classList.remove("lock");
    }
  }, [lenis, ready]);
  useEffect(() => {
    if (RM && ready) document.body.classList.remove("lock");
  }, [ready]);
  return lenis;
}

/** scroll to a target with a duration that grows with the distance, so long jumps stay readable instead of snapping */
export function glide(lenis, target, offset = 0) {
  const to =
      target === 0 ? 0 : target.getBoundingClientRect().top + scrollY + offset,
    d = Math.abs(to - scrollY);
  if (!lenis) {
    scrollTo({ top: to, behavior: "smooth" });
    return;
  }
  lenis.scrollTo(to, {
    duration: Math.min(2.8, Math.max(0.9, d / 2400)),
    easing: (t) => 1 - Math.pow(1 - t, 4),
    onComplete: () =>
      d > 1500 && to === 0 && window.dispatchEvent(new Event("replayhero")),
  });
}

/** Every scroll animation of the page. Components stay plain markup.
 *  The animation set is rebuilt whenever the screen crosses a breakpoint (phone / tablet / desktop). */
export function useAnimations(ready) {
  useLayoutEffect(() => {
    document.documentElement.classList.add(RM ? "rm" : "js");
    const ctx = gsap.context(() => {
      /* hero rows & letters wait clipped below until the smooth curtain-up reveal runs */
      const hs = new SplitText(".big .row > span", {
        type: "chars",
        charsClass: "ch",
      });
      gsap.set(".big .row", { clipPath: "inset(0 0 100% 0)" });
      gsap.set(hs.chars, { y: 24, opacity: 0 });
      gsap.set([".hmeta > div", ".hfoot > *", ".topbar"], {
        opacity: 0,
        y: 24,
      });
      gsap.to("#bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
      });
      /* rolling role slot: any number of roles (the first is repeated at the end for a seamless loop) */
      const slot = $(".slot-in");
      if (slot) {
        const n = slot.children.length,
          tl = gsap.timeline({ repeat: -1 });
        for (let i = 1; i < n; i++)
          tl.to(
            slot,
            { yPercent: -(100 / n) * i, duration: 0.7, ease: "power3.inOut" },
            "+=1.8",
          );
        tl.set(slot, { yPercent: 0 }, "+=1.8");
      }
      /* nav hides smoothly while scrolling down */
      let last = 0;
      if (!RM)
        ScrollTrigger.create({
          onUpdate: () => {
            const y = scrollY;
            $(".topbar")?.classList.toggle("h", y > last && y > 500);
            last = y;
          },
        });

      const mm = gsap.matchMedia();
      mm.add(
        {
          desk: "(min-width: 1024px)",
          tab: "(min-width: 861px) and (max-width: 1023px)",
          mob: "(max-width: 860px)",
        },
        (c) => {
          const { mob, tab } = c.conditions,
            lite = RM;
          let alive = true;
          const Y = mob ? 16 : 22,
            D = mob ? 0.65 : 0.85,
            REPLAY = "play none none none";
          /* ---- hero: pinned curtain on tablet/desktop, soft parallax fade on phones ---- */
          if (!lite) {
            const st = {
              trigger: "#hero",
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            };
            gsap.to(".r1", {
              xPercent: mob ? -4 : tab ? -5 : -7,
              ease: "none",
              scrollTrigger: st,
            });
            gsap.to(".r2", {
              xPercent: mob ? 4 : tab ? 5 : 7,
              ease: "none",
              scrollTrigger: st,
            });
            if (mob)
              gsap.to(".hin", {
                yPercent: -10,
                opacity: 0.15,
                ease: "none",
                scrollTrigger: st,
              });
            else {
              gsap.to("#hero .dim", {
                opacity: 0.92,
                ease: "none",
                scrollTrigger: st,
              });
              ScrollTrigger.create({
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                pin: true,
                pinSpacing: false,
              });
            }
          }
          /* ---- blur-to-sharp reveals triggered once on scroll ---- */
          $$(".rv").forEach((e) =>
            gsap.fromTo(
              e,
              { y: Y, opacity: 0, filter: lite ? "none" : "blur(8px)" },
              {
                y: 0,
                opacity: 1,
                filter: "blur(0px)",
                duration: D,
                ease: "power3.out",
                clearProps: "filter",
                scrollTrigger: {
                  trigger: e,
                  start: mob ? "top 95%" : "top 90%",
                  toggleActions: REPLAY,
                },
              },
            ),
          );
          $$(".draw").forEach((e) =>
            gsap.fromTo(
              e,
              { scaleX: 0, transformOrigin: "0 50%" },
              {
                scaleX: 1,
                duration: 1.1,
                ease: "power3.inOut",
                scrollTrigger: {
                  trigger: e,
                  start: "top 95%",
                  toggleActions: REPLAY,
                },
              },
            ),
          );
          $$("[data-n]").forEach((e) => {
            const d = +(e.dataset.d || 0),
              o = { v: 0 };
            const tw = gsap.to(o, {
              v: +e.dataset.n,
              duration: 1.7,
              ease: "power2.out",
              paused: true,
              onUpdate: () => (e.textContent = o.v.toFixed(d)),
            });
            ScrollTrigger.create({
              trigger: e,
              start: "top 94%",
              onEnter: () => tw.restart(),
              onEnterBack: () => tw.restart(),
              onLeaveBack: () => {
                tw.pause(0);
                e.textContent = (0).toFixed(d);
              },
            });
          });
          $$(".srow").forEach((r) =>
            gsap.from(r.querySelectorAll(".chips span"), {
              opacity: 0,
              y: 12,
              stagger: 0.03,
              duration: 0.48,
              ease: "power2.out",
              scrollTrigger: {
                trigger: r,
                start: "top 90%",
                toggleActions: REPLAY,
              },
            }),
          );
          gsap.fromTo(
            ".jl i",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".jt",
                start: "top 70%",
                end: "bottom 70%",
                scrub: true,
              },
            },
          );
          if (!lite)
            gsap.from(".fbig", {
              yPercent: mob ? 25 : 45,
              ease: "none",
              scrollTrigger: {
                trigger: "footer",
                start: "top bottom",
                end: "bottom bottom",
                scrub: true,
              },
            });
          /* ---- process: line draws across on wide screens, down on phones; steps light up and un-light ---- */
          gsap.fromTo(
            ".pline i",
            mob ? { scaleY: 0 } : { scaleX: 0 },
            mob
              ? {
                  scaleY: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: ".pr",
                    start: "top 78%",
                    end: "bottom 70%",
                    scrub: true,
                  },
                }
              : {
                  scaleX: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: ".pr",
                    start: "top 78%",
                    end: "bottom 70%",
                    scrub: true,
                  },
                },
          );
          $$(".ps").forEach((el) =>
            ScrollTrigger.create({
              trigger: el,
              start: "top 80%",
              onEnter: () => el.classList.add("on"),
              onLeaveBack: () => el.classList.remove("on"),
            }),
          );

          if (!lite && !mob) {
            /* ---- services: pinned storytelling with reading pauses on each slide ---- */
            const items = $$(".wi-item"),
              side = $$(".wi-side span"),
              cnt = $(".wi-count b"),
              N = items.length,
              STEP = 1.5,
              len = () => "+=" + N * (tab ? 105 : 125) + "%";
            gsap.set(items, { opacity: 0, yPercent: 24 });
            gsap.set(items[0], { opacity: 1, yPercent: 0 });
            const tl = gsap.timeline({
              defaults: { ease: "power2.inOut" },
              onUpdate: () => {
                const i = Math.max(
                  0,
                  Math.min(N - 1, Math.floor((tl.time() + 0.35) / STEP)),
                );
                cnt.textContent = "0" + (i + 1);
                side.forEach((e, k) => e.classList.toggle("on", k === i));
              },
              scrollTrigger: {
                trigger: "#services",
                start: "top top",
                end: len,
                pin: true,
                scrub: 0.95,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              },
            });
            side[0]?.classList.add("on");
            items.forEach((el, i) => {
              if (!i) return;
              const at = (i - 1) * STEP + 0.55;
              tl.to(
                items[i - 1],
                { opacity: 0, yPercent: -24, duration: 0.5 },
                at,
              ).to(el, { opacity: 1, yPercent: 0, duration: 0.55 }, at + 0.35);
            });
            tl.to({}, { duration: 0.7 });
            gsap.to(".wi-bg", {
              xPercent: -32,
              ease: "none",
              scrollTrigger: {
                trigger: "#services",
                start: "top top",
                end: len,
                scrub: 0.95,
              },
            });
            /* ---- projects: calm horizontal reel with intro & outro holds ---- */
            const reel = $(".reel"),
              rc = $(".rcount b"),
              bar = $(".rline i"),
              n = $$(".pn").length,
              dist = () => Math.max(0, reel.scrollWidth - innerWidth),
              reelEnd = () => "+=" + Math.round(dist() * 1.35);
            const reelTl = gsap.timeline({
              scrollTrigger: {
                trigger: "#work",
                start: "top top",
                end: reelEnd,
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (s) => {
                  const p = Math.min(
                    1,
                    Math.max(0, (s.progress - 0.06) / 0.86),
                  );
                  bar.style.transform = `scaleX(${p})`;
                  rc.textContent = String(
                    Math.min(n, Math.round(p * (n - 1)) + 1),
                  ).padStart(2, "0");
                },
              },
            });
            reelTl
              .to({}, { duration: 0.07 })
              .to(reel, { x: () => -dist(), ease: "none", duration: 1 })
              .to({}, { duration: 0.09 });
            /* the phone / browser mockups float against the reel's movement */
            $$(".pn .pv > *").forEach((v) =>
              gsap.fromTo(
                v,
                { yPercent: 6 },
                {
                  yPercent: -6,
                  ease: "none",
                  scrollTrigger: {
                    trigger: "#work",
                    start: "top top",
                    end: reelEnd,
                    scrub: 1,
                  },
                },
              ),
            );
          } else if (!lite) {
            /* ---- phones: services and projects become vertical stories with their own motion ---- */
            $$(".wi-item").forEach((it) =>
              gsap.from(it.children, {
                y: 36,
                opacity: 0,
                stagger: 0.09,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: it,
                  start: "top 88%",
                  toggleActions: REPLAY,
                },
              }),
            );
            $$(".wi-n").forEach((el) =>
              gsap.from(el, {
                x: -50,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 95%",
                  end: "top 55%",
                  scrub: true,
                },
              }),
            );
            $$(".pn").forEach((card) => {
              gsap.from(card, {
                y: 80,
                opacity: 0,
                scale: 0.96,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 92%",
                  toggleActions: REPLAY,
                },
              });
              const v = card.querySelector(".pv > *");
              if (v)
                gsap.fromTo(
                  v,
                  { y: 34 },
                  {
                    y: -34,
                    ease: "none",
                    scrollTrigger: {
                      trigger: card,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: true,
                    },
                  },
                );
              gsap.from(card.querySelectorAll(".pc li"), {
                x: -18,
                opacity: 0,
                stagger: 0.07,
                duration: 0.5,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: card,
                  start: "top 70%",
                  toggleActions: REPLAY,
                },
              });
            });
          } else {
            $$(".wi-item,.pn").forEach((el) =>
              gsap.from(el, {
                y: 20,
                opacity: 0,
                duration: 0.6,
                scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  toggleActions: REPLAY,
                },
              }),
            );
          }
          /* ---- headings, lead paragraph and the big contact line need final fonts to split correctly ---- */
          document.fonts.ready.then(() => {
            if (!alive) return;
            c.add(() => {
              $$(".h2").forEach((h) => {
                if (lite) {
                  gsap.from(h, {
                    y: 18,
                    opacity: 0,
                    duration: 0.6,
                    scrollTrigger: {
                      trigger: h,
                      start: "top 90%",
                      toggleActions: REPLAY,
                    },
                  });
                  return;
                }
                const s = new SplitText(h, { type: "lines", mask: "lines" });
                gsap.from(s.lines, {
                  yPercent: 108,
                  opacity: 0,
                  stagger: mob ? 0.06 : 0.09,
                  duration: mob ? 0.75 : 0.9,
                  ease: "power4.out",
                  scrollTrigger: {
                    trigger: h,
                    start: mob ? "top 92%" : "top 88%",
                    toggleActions: REPLAY,
                  },
                });
              });
              const lead = new SplitText("#lead", { type: "words" });
              gsap.fromTo(
                lead.words,
                { opacity: 0.16 },
                {
                  opacity: 1,
                  stagger: 0.1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: "#lead",
                    start: mob ? "top 88%" : "top 82%",
                    end: mob ? "bottom 60%" : "bottom 50%",
                    scrub: true,
                  },
                },
              );
              if (!lite) {
                const say = new SplitText(".say > span", { type: "chars" });
                gsap.from(say.chars, {
                  yPercent: 100,
                  opacity: 0,
                  stagger: 0.04,
                  duration: 0.8,
                  ease: "power4.out",
                  scrollTrigger: {
                    trigger: ".say",
                    start: "top 90%",
                    toggleActions: REPLAY,
                  },
                });
              }
              ScrollTrigger.refresh();
            });
          });
          return () => {
            alive = false;
          };
        },
      );
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });
    return () => {
      ctx.revert();
      document.documentElement.classList.remove("js", "rm");
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    let offProx = () => {};
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        onComplete: () => {
          ScrollTrigger.refresh();
          if (!RM && matchMedia("(hover:hover)").matches) {
            offProx = heroProximity();
          }
        },
      });
      if (RM)
        intro
          .to(".topbar", { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" })
          .to(".big .row", { clipPath: "inset(0 0 0% 0)", duration: 0.45, ease: "power3.out" }, 0)
          .to(
            ".big .ch",
            { y: 0, opacity: 1, stagger: 0.015, duration: 0.5, ease: "power3.out" },
            0,
          )
          .to(
            [".hmeta > div", ".hfoot > *"],
            { opacity: 1, y: 0, stagger: 0.04, duration: 0.45, ease: "power3.out" },
            0.12,
          );
      else
        intro
          .to(".topbar", {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power4.out",
          })
          .to(
            ".big .row",
            {
              clipPath: "inset(0 0 0% 0)",
              stagger: 0.1,
              duration: 0.75,
              ease: "power4.out",
              clearProps: "clipPath",
            },
            "-=0.35",
          )
          .to(
            ".big .ch",
            {
              y: 0,
              opacity: 1,
              stagger: 0.024,
              duration: 0.75,
              ease: "power4.out",
            },
            "<",
          )
          .to(
            [".hmeta > div", ".hfoot > *"],
            {
              opacity: 1,
              y: 0,
              stagger: 0.06,
              duration: 0.65,
              ease: "power4.out",
            },
            "-=0.45",
          );
    });
    /* back-to-top (or any long jump up) plays the hero introduction smoothly */
    const replay = () => {
      if (RM) return;
      gsap.fromTo(
        ".big .row",
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", stagger: 0.08, duration: 0.65, ease: "power4.out" },
      );
      gsap.fromTo(
        ".big .ch",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.02,
          duration: 0.65,
          ease: "power4.out",
          overwrite: true,
        },
      );
      gsap.fromTo(
        [".hmeta > div", ".hfoot > *"],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.05, duration: 0.6, ease: "power4.out" },
      );
    };
    window.addEventListener("replayhero", replay);
    return () => {
      window.removeEventListener("replayhero", replay);
      offProx();
      ctx.revert();
    };
  }, [ready]);
}

/** refined magnetic vertical lift + smooth accent color response across hero letters */
function heroProximity() {
  const chars = $$(".big .ch"),
    hero = $("#hero");
  if (!hero || !chars.length) return () => {};
  const radius = 210;
  const onMove = (e) => {
    chars.forEach((c) => {
      const r = c.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const k = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
      gsap.to(c, {
        y: -k * 10,
        scale: 1 + k * 0.055,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
      c.classList.toggle("hot", k > 0.35);
    });
  };
  const onLeave = () => {
    chars.forEach((c) => {
      gsap.to(c, {
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
      c.classList.remove("hot");
    });
  };
  hero.addEventListener("pointermove", onMove, { passive: true });
  hero.addEventListener("pointerleave", onLeave);
  return () => {
    hero.removeEventListener("pointermove", onMove);
    hero.removeEventListener("pointerleave", onLeave);
  };
}
