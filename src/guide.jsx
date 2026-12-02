"use client";

import { useEffect, useRef } from "react";
import bodyHtml from "./bodyHtml";
import Footer from "./Footer";

export default function Page() {
  const rootRef = useRef(null);

  useEffect(() => {
    const cleanupFns = [];

    (function () {
      const h = document.getElementById("siteHeader");
      const onScroll = function () {
        h.classList.toggle("scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanupFns.push(() => window.removeEventListener("scroll", onScroll));

      const navBtn = document.getElementById("navToggle");
      const navMenu = document.getElementById("mobileMenu");
      const navScrim = document.getElementById("navScrim");
      const navClose = document.getElementById("navClose");
      function setMenu(open) {
        document.body.classList.toggle("nav-open", open);
        navBtn.setAttribute("aria-expanded", open ? "true" : "false");
        navBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      }
      const onNavBtn = () =>
        setMenu(!document.body.classList.contains("nav-open"));
      const onNavClose = () => setMenu(false);
      const onNavScrim = () => setMenu(false);
      const onNavMenuClick = (e) => {
        if (e.target.closest("a")) setMenu(false);
      };
      const onKeydown = (e) => {
        if (e.key === "Escape") setMenu(false);
      };
      const onResize = () => {
        if (window.innerWidth > 900) setMenu(false);
      };
      navBtn.addEventListener("click", onNavBtn);
      navClose.addEventListener("click", onNavClose);
      navScrim.addEventListener("click", onNavScrim);
      navMenu.addEventListener("click", onNavMenuClick);
      document.addEventListener("keydown", onKeydown);
      window.addEventListener("resize", onResize);
      cleanupFns.push(() => {
        navBtn.removeEventListener("click", onNavBtn);
        navClose.removeEventListener("click", onNavClose);
        navScrim.removeEventListener("click", onNavScrim);
        navMenu.removeEventListener("click", onNavMenuClick);
        document.removeEventListener("keydown", onKeydown);
        window.removeEventListener("resize", onResize);
      });

      const reduce = window.matchMedia(
        "(prefers-reduced-motion:reduce)"
      ).matches;
      if (reduce) document.body.classList.add("reduced");

      const track = document.getElementById("track");
      const slides = track.children.length;
      const hero = document.querySelector(".hero");
      const dotsWrap = document.getElementById("dots");
      let i = 0;
      let timer = null;

      dotsWrap.innerHTML = "";
      for (let s = 0; s < slides; s++) {
        const b = document.createElement("button");
        b.setAttribute("role", "tab");
        b.setAttribute("aria-label", "Slide " + (s + 1));
        ((idx) => {
          b.addEventListener("click", () => go(idx, true));
        })(s);
        dotsWrap.appendChild(b);
      }
      const dots = dotsWrap.children;

      function render() {
        track.style.transform = "translateX(-" + i * 100 + "%)";
        for (let d = 0; d < dots.length; d++)
          dots[d].classList.toggle("on", d === i);
      }
      function go(n, manual) {
        i = (n + slides) % slides;
        render();
        if (manual) restart();
      }
      function restart() {
        if (reduce) return;
        if (timer) clearInterval(timer);
        timer = setInterval(() => {
          go(i + 1);
        }, 6500);
      }
      const arrowNext = document.getElementById("arrowNext");
      const arrowPrev = document.getElementById("arrowPrev");
      const onNext = () => go(i + 1, true);
      const onPrev = () => go(i - 1, true);
      const onMouseEnter = () => {
        if (timer) clearInterval(timer);
      };
      arrowNext.addEventListener("click", onNext);
      arrowPrev.addEventListener("click", onPrev);
      hero.addEventListener("mouseenter", onMouseEnter);
      hero.addEventListener("mouseleave", restart);
      render();
      restart();
      cleanupFns.push(() => {
        arrowNext.removeEventListener("click", onNext);
        arrowPrev.removeEventListener("click", onPrev);
        hero.removeEventListener("mouseenter", onMouseEnter);
        hero.removeEventListener("mouseleave", restart);
        if (timer) clearInterval(timer);
      });

      const radios = document.querySelectorAll('input[name="filter"]');
      const searchEl = document.getElementById("searchInput");
      const cards = Array.prototype.slice.call(
        document.querySelectorAll(".card")
      );
      const groups = Array.prototype.slice.call(
        document.querySelectorAll(".group")
      );
      const empty = document.getElementById("empty");
      function cf() {
        for (let r = 0; r < radios.length; r++)
          if (radios[r].checked) return radios[r].value;
        return "all";
      }
      function apply() {
        const f = cf();
        const q = searchEl.value.trim().toLowerCase();
        let any = false;
        cards.forEach((c) => {
          const show =
            (f === "all" || c.dataset.cat === f) &&
            (!q || (c.dataset.name || "").indexOf(q) !== -1);
          c.style.display = show ? "" : "none";
          if (show) any = true;
        });
        groups.forEach((g) => {
          const vis = Array.prototype.slice
            .call(g.querySelectorAll(".card"))
            .some((c) => c.style.display !== "none");
          g.style.display = vis ? "" : "none";
        });
        empty.classList.toggle("show", !any);
      }
      radios.forEach((r) => r.addEventListener("change", apply));
      searchEl.addEventListener("input", apply);
      cleanupFns.push(() => {
        radios.forEach((r) => r.removeEventListener("change", apply));
        searchEl.removeEventListener("input", apply);
      });
    })();

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
      <Footer />
    </>
  );
}
