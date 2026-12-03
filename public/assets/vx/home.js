/* Reference homepage and product interactions. Effects are scoped to the mounted page. */
window.VxMountHome = function mountReferenceHome(root, signal, adaptHtml) {
  const query = (selector, context = root) => context.querySelector(selector);
  const queryAll = (selector, context = root) => [...context.querySelectorAll(selector)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pendingTimers = new Set();
  const pendingFrames = new Set();
  const observers = new Set();
  function setTimeout(callback, delay) {
    const timer = window.setTimeout(() => {
      pendingTimers.delete(timer);
      if (!signal.aborted) callback();
    }, delay);
    pendingTimers.add(timer);
    return timer;
  }
  function clearTimeout(timer) {
    pendingTimers.delete(timer);
    window.clearTimeout(timer);
  }
  function requestAnimationFrame(callback) {
    const frame = window.requestAnimationFrame(time => {
      pendingFrames.delete(frame);
      if (!signal.aborted) callback(time);
    });
    pendingFrames.add(frame);
    return frame;
  }
  function trackObserver(Observer, handler, options) {
    const observer = new Observer((...entries) => {
      if (!signal.aborted) handler(...entries);
    }, options);
    observers.add(observer);
    return observer;
  }
  function fetch(url) {
    return window.fetch(url, {
      signal
    });
  }
  signal.addEventListener("abort", () => {
    pendingTimers.forEach(timer => window.clearTimeout(timer));
    pendingFrames.forEach(frame => window.cancelAnimationFrame(frame));
    observers.forEach(observer => observer.disconnect());
    pendingTimers.clear();
    pendingFrames.clear();
    observers.clear();
  }, {
    once: true
  });
  let channelData, requestedChannel, channelSwapTimer, channelTransitionTimer;
  function fitMobileGrowthCards() {
    let t = root.querySelector("#growth");
    if (!t) return;
    let a = window.matchMedia("(max-width: 767px)"),
      f = [...t.querySelectorAll("[data-stage-pane]")].map(o => {
        let r = [...o.children].find(g => g.classList.contains("md:hidden"));
        if (!r || !r.firstElementChild) return null;
        let p = r.firstElementChild,
          h = [...p.children],
          u = [...r.querySelectorAll('button[aria-label^="Slide "]')];
        if (!h.length) return null;
        r.classList.add("vx-growth-fit"), p.classList.add("vx-growth-fit-track"), h.forEach(g => g.classList.add("vx-growth-fit-card"));
        let c = u[0]?.style.backgroundColor || "#038FDF";
        r.style.setProperty("--vx-fit-accent", c);
        let n = 0,
          e = () => {
            !a.matches || o.hidden || h[n].querySelectorAll('[style*="width: 717px"]').forEach(g => {
              if (!g.style.transformOrigin.includes("top center")) return;
              let v = g.parentElement.clientWidth;
              v > 0 && g.style.setProperty("--vx-diagram-zoom", String(Math.min(1, v / 717)));
            });
          },
          m = g => {
            n = (g + h.length) % h.length, h.forEach((v, b) => v.classList.toggle("vx-fit-active", b === n)), u.forEach((v, b) => {
              v.classList.toggle("vx-fit-active", b === n), v.setAttribute("aria-current", b === n ? "true" : "false");
            }), e();
          };
        u.forEach((g, v) => g.addEventListener("click", () => m(v), {
          signal
        }));
        let l = null;
        return p.addEventListener("touchstart", g => {
          l = [g.touches[0].clientX, g.touches[0].clientY];
        }, {
          passive: !0,
          signal
        }), p.addEventListener("touchend", g => {
          if (!l) return;
          let v = g.changedTouches[0].clientX - l[0],
            b = g.changedTouches[0].clientY - l[1];
          Math.abs(v) > 35 && Math.abs(v) > Math.abs(b) && m(n + (v < 0 ? 1 : -1)), l = null;
        }, {
          passive: !0,
          signal
        }), p.addEventListener("touchcancel", () => {
          l = null;
        }, {
          passive: !0,
          signal
        }), trackObserver(window.ResizeObserver, e).observe(p), trackObserver(window.MutationObserver, () => {
          o.hidden || m(0);
        }).observe(o, {
          attributes: !0,
          attributeFilter: ["hidden"]
        }), m(0), {
          fit: e
        };
      }).filter(Boolean);
    a.addEventListener("change", () => f.forEach(o => o.fit()), {
      signal
    });
  }
  function mountChannelPagination() {
    let t = root.querySelector("[data-vx-channel-showcase]");
    if (!t) return;
    let a = () => {
      let f = t.querySelector("[data-vx-channel-content] .vx-chc");
      if (!f || f.nextElementSibling?.classList.contains("vx-channel-pagination")) return;
      let o = [...f.querySelectorAll(".vx-chc__card")];
      if (o.length < 2) return;
      let r = document.createElement("div");
      r.className = "vx-channel-pagination", r.setAttribute("role", "group"), r.setAttribute("aria-label", "Feature cards"), r.style.setProperty("--a", getComputedStyle(f).getPropertyValue("--a") || "3,143,223");
      let p = (v, b, w) => {
          let S = document.createElement("button");
          return S.type = "button", S.className = b, S.setAttribute("aria-label", v), S.textContent = w, S;
        },
        h = p("Previous feature", "vx-channel-arrow", "\u2039"),
        u = p("Next feature", "vx-channel-arrow", "\u203A"),
        c = document.createElement("div");
      c.className = "vx-channel-dots";
      let n = v => o[v].offsetLeft - o[0].offsetLeft,
        e = () => o.reduce((v, b, w) => Math.abs(n(w) - f.scrollLeft) < Math.abs(n(v) - f.scrollLeft) ? w : v, 0),
        m = v => f.scrollTo({
          left: n(Math.max(0, Math.min(o.length - 1, v))),
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
        }),
        l = o.map((v, b) => {
          let w = p(`Show feature ${b + 1}`, "vx-channel-dot", "");
          return w.addEventListener("click", () => m(b), {
            signal
          }), c.append(w), w;
        }),
        g = () => {
          let v = e();
          l.forEach((b, w) => b.setAttribute("aria-current", String(v === w))), h.disabled = v === 0, u.disabled = v === o.length - 1;
        };
      h.addEventListener("click", () => m(e() - 1), {
        signal
      }), u.addEventListener("click", () => m(e() + 1), {
        signal
      }), r.append(h, c, u), f.after(r), f.addEventListener("scroll", g, {
        passive: !0,
        signal
      }), g();
    };
    trackObserver(window.MutationObserver, a).observe(t, {
      childList: !0,
      subtree: !0
    }), a();
  }
  function mountInteractiveGrids() {
    if (root.querySelector("#vertex-grid-v4") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t = document.createElement("style");
    t.id = "vertex-grid-v4", t.textContent = `
    .vs-repeating-grid-section.vx-grid-v4::after,
    .vx-section--tint.vx-grid-v4::before,
    .vx-ind__stage.vx-grid-v4::before,
    .vs-footer.vx-grid-v4::before {
      opacity: 1 !important;
      background-image: linear-gradient(var(--sg-cell),var(--sg-cell)),
        radial-gradient(circle at var(--sg-click-x,-100px) var(--sg-click-y,-100px), transparent 0, transparent var(--sg-inner,0px), var(--sg-ring,transparent) var(--sg-radius,0px), transparent var(--sg-outer,0px)),
        linear-gradient(to right,var(--sg-line) 1px,transparent 1px),
        linear-gradient(to bottom,var(--sg-line) 1px,transparent 1px) !important;
      background-size: var(--sg-size) var(--sg-size),100% 100%,var(--sg-size) var(--sg-size),var(--sg-size) var(--sg-size) !important;
      background-repeat: no-repeat,no-repeat,repeat,repeat !important;
      background-position: var(--sg-x,-100px) var(--sg-y,-100px),0 0,var(--sg-offset,0px) var(--sg-neg,0px),var(--sg-offset,0px) var(--sg-neg,0px) !important;
      mask-image: linear-gradient(to bottom,transparent,#000 12%,#000 88%,transparent) !important;
      -webkit-mask-image: linear-gradient(to bottom,transparent,#000 12%,#000 88%,transparent) !important;
      pointer-events: none !important;
    }
  `, root.prepend(t), signal.addEventListener("abort", () => t.remove(), {
      once: true
    });
    let a = new Set(),
      f = 0,
      o = () => {
        !f && a.size && !document.hidden && (f = requestAnimationFrame(r));
      };
    function r(n) {
      f = 0;
      for (let e of a) {
        let m = n * .025 % e.size,
          l = (v, b) => e.el.style.setProperty(v, b);
        l("--sg-offset", `${m}px`), l("--sg-neg", `${-m}px`), e.point && (l("--sg-x", `${Math.floor((e.point.x - m) / e.size) * e.size + m}px`), l("--sg-y", `${Math.floor((e.point.y + m) / e.size) * e.size - m}px`)), l("--sg-cell", e.point ? e.highlight : "transparent");
        let g = e.click ? n - e.click.time : 1e3;
        if (g < 650) {
          let v = g * .38;
          l("--sg-inner", `${Math.max(0, v - 15)}px`), l("--sg-radius", `${v}px`), l("--sg-outer", `${v + 15}px`), l("--sg-ring", `rgba(${e.rgb},${(e.footer ? .2 : .15) * (1 - g / 650)})`);
        } else l("--sg-ring", "transparent");
      }
      o();
    }
    let p = trackObserver(window.IntersectionObserver, n => {
        for (let e of n) {
          let m = h.get(e.target);
          e.isIntersecting ? a.add(m) : (a.delete(m), m.point = null);
        }
        o();
      }),
      h = new Map(),
      u = root.querySelector(".vx-hero--product"),
      c = u && getComputedStyle(u).getPropertyValue("--brand").trim();
    for (let n of root.querySelectorAll(".vs-repeating-grid-section,.vx-section--tint,.vx-ind__stage,footer.vs-footer")) {
      let e = n.matches("footer"),
        m = e ? "#44BBFF" : location.pathname.includes("/products/whatsapp-") ? "#138347" : getComputedStyle(n).getPropertyValue("--brand").trim() || c || "#038FDF",
        l = /^#[0-9a-f]{6}$/i.test(m) ? m.slice(1) : "038FDF",
        g = [0, 2, 4].map(S => parseInt(l.slice(S, S + 2), 16)).join(","),
        v = n.matches(".vx-ind__stage") ? 32 : 48,
        b = {
          el: n,
          size: v,
          rgb: g,
          footer: e,
          highlight: `rgba(${g},${e ? .2 : .11})`,
          point: null,
          click: null
        };
      h.set(n, b), n.style.setProperty("--sg-size", `${v}px`), n.style.setProperty("--sg-line", `rgba(${g},${e ? .16 : .075})`), n.style.setProperty("--sg-cell", "transparent"), n.classList.add("vx-grid-v4");
      let w = S => {
        let P = n.getBoundingClientRect();
        return {
          x: S.clientX - P.left,
          y: S.clientY - P.top
        };
      };
      n.addEventListener("pointermove", S => {
        S.pointerType !== "touch" && (b.point = w(S));
      }, {
        passive: !0,
        signal
      }), n.addEventListener("pointerleave", () => {
        b.point = null;
      }, {
        signal
      }), n.addEventListener("pointerdown", S => {
        b.click = {
          ...w(S),
          time: performance.now()
        }, n.style.setProperty("--sg-click-x", `${b.click.x}px`), n.style.setProperty("--sg-click-y", `${b.click.y}px`);
      }, {
        passive: !0,
        signal
      }), p.observe(n);
    }
    document.addEventListener("visibilitychange", o, {
      signal
    });
  }
  function mountRevealAndCounters() {
    let t = queryAll("[data-vx-reveal], [data-vx-steps]"),
      a = queryAll("[data-vx-count]");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      t.forEach(r => r.classList.add("is-in")), a.forEach(r => {
        r.textContent = r.dataset.vxCount;
      });
      return;
    }
    let f = trackObserver(window.IntersectionObserver, r => {
      r.forEach(p => {
        p.isIntersecting && (p.target.classList.add("is-in"), f.unobserve(p.target));
      });
    }, {
      rootMargin: "0px 0px -8% 0px",
      threshold: .12
    });
    t.forEach(r => f.observe(r));
    let o = trackObserver(window.IntersectionObserver, r => {
      r.forEach(p => {
        if (!p.isIntersecting) return;
        o.unobserve(p.target);
        let h = p.target,
          u = parseFloat(h.dataset.vxCount),
          c = (h.dataset.vxCount.split(".")[1] || "").length,
          n = performance.now(),
          e = 1600,
          m = l => {
            let g = Math.min(1, (l - n) / e),
              v = u * (1 - Math.pow(1 - g, 4));
            h.textContent = v.toFixed(c), g < 1 && requestAnimationFrame(m);
          };
        requestAnimationFrame(m);
      });
    }, {
      threshold: .5
    });
    a.forEach(r => o.observe(r));
  }
  function mountChannelRail() {
    let t = query("[data-vx-channel-rail]");
    t?.addEventListener("click", a => {
      let f = a.target.closest("button[data-channel]");
      if (!f || !t.contains(f)) return;
      let o = f.dataset.channel;
      selectChannel(o), t.dispatchEvent(new CustomEvent("vx:channel-select", {
        detail: o
      }));
    }, {
      signal
    });
  }
  async function selectChannel(t) {
    let a = query("[data-vx-channel-showcase]");
    if (!a || !t || requestedChannel === t || (requestedChannel = t, clearTimeout(channelSwapTimer), a.classList.remove("vx-swap-out"), a.dataset.channel === t)) return;
    channelData ?? (channelData = fetch(a.dataset.vxChannelData).then(o => {
      if (!o.ok) throw new Error("Could not load channel content");
      return o.json();
    }));
    let f;
    try {
      f = await channelData;
    } catch {
      channelData = void 0, requestedChannel = void 0;
      return;
    }
    requestedChannel !== t || !Object.prototype.hasOwnProperty.call(f, t) || (a.classList.add("vx-swap-out"), channelSwapTimer = setTimeout(() => {
      let o = query("[data-vx-channel-content]", a);
      if (!o) {
        a.classList.remove("vx-swap-out"), requestedChannel = void 0;
        return;
      }
      o.outerHTML = adaptHtml(f[t]), a.dataset.channel = t;
      let r = query("[data-vx-channel-rail]", a);
      queryAll("button[data-channel]", r || a).forEach(p => p.setAttribute("aria-pressed", String(p.dataset.channel === t))), a.classList.remove("vx-swap-out"), a.classList.add("vx-swap-in"), clearTimeout(channelTransitionTimer), channelTransitionTimer = setTimeout(() => a.classList.remove("vx-swap-in"), 700);
    }, reduceMotion ? 0 : 260));
  }
  function mountGrowthStages() {
    let t = query("[data-vx-growth]");
    if (!t) return;
    let a = t.closest("section"),
      f = queryAll("[data-stage-bar]", t),
      o = queryAll("[data-stage-pane]", a),
      r = 0,
      p = (h, u) => {
        h !== r && (r = h, f.forEach((c, n) => {
          c.hidden = n !== h;
        }), o.forEach((c, n) => {
          c.hidden = n !== h, n === h && (c.classList.remove("is-entering"), c.offsetWidth, c.classList.add("is-entering"));
        }), a.dataset.stage = String(h), a.style.setProperty("--stage", h), t.style.setProperty("--stage", h), u && queryAll("button", f[h])[h]?.focus());
      };
    a.dataset.stage = "0", f.forEach(h => {
      queryAll("button", h).forEach((c, n) => {
        c.setAttribute("role", "tab"), c.setAttribute("aria-selected", String(h.dataset.stageBar === String(n))), c.addEventListener("click", () => p(n), {
          signal
        }), c.addEventListener("keydown", e => {
          e.key === "ArrowRight" && (e.preventDefault(), p((r + 1) % 3, !0)), e.key === "ArrowLeft" && (e.preventDefault(), p((r + 2) % 3, !0));
        }, {
          signal
        });
      }), h.firstElementChild?.setAttribute("role", "tablist");
    });
  }
  function mountGrowthCarousel() {
    let t = queryAll("#growth [data-stage-pane]");
    if (!t.length) return;
    let a = 9e3,
      f = [];
    t.forEach(o => {
      let r = query(".hidden.md\\:block > .grid", o) || query(".grid", o);
      if (!r || r.children.length < 2) return;
      let p = [...r.children],
        h = document.createElement("div");
      h.className = "vx-gsw", h.style.setProperty("--dur", a + "ms");
      let u = document.createElement("div");
      u.className = "vx-gsw__nav", u.setAttribute("role", "tablist");
      let c = p.map((l, g) => {
        let v = query("h3", l),
          b = v && v.nextElementSibling && v.nextElementSibling.tagName === "P" ? v.nextElementSibling : null,
          w = document.createElement("button");
        return w.type = "button", w.className = "vx-gsw__item", w.setAttribute("role", "tab"), w.innerHTML = `<b>0${g + 1}</b><strong></strong><span></span><i></i>`, query("strong", w).textContent = v ? v.textContent.trim() : `Step ${g + 1}`, query("span", w).textContent = b ? b.textContent.trim() : "", u.appendChild(w), w;
      });
      r.parentNode.insertBefore(h, r), h.append(u, r);
      let n = {
          cur: -1,
          t: 0,
          left: a,
          since: 0,
          pane: o,
          wrap: h
        },
        e = l => {
          n.cur = l, p.forEach((g, v) => g.classList.toggle("is-on", v === l)), c.forEach((g, v) => {
            g.setAttribute("aria-selected", String(v === l));
            let b = query("i", g);
            b.style.animation = "none", b.offsetWidth, b.style.animation = "";
          }), n.left = a, m();
        },
        m = () => {
          clearTimeout(n.t), n.since = Date.now(), n.t = setTimeout(() => {
            if (o.hidden || document.hidden || !matchMedia("(min-width: 1024px)").matches) return n.left = a, m();
            e((n.cur + 1) % p.length);
          }, n.left);
        };
      c.forEach((l, g) => l.addEventListener("click", () => e(g), {
        signal
      })), h.addEventListener("mouseenter", () => {
        clearTimeout(n.t), n.left = Math.max(800, n.left - (Date.now() - n.since)), h.classList.add("is-paused");
      }, {
        signal
      }), h.addEventListener("mouseleave", () => {
        h.classList.remove("is-paused"), m();
      }, {
        signal
      }), e(0), f.push(n);
    }), queryAll("#growth [data-stage-bar] button").forEach(o => o.addEventListener("click", () => {
      requestAnimationFrame(() => f.forEach(r => {
        r.pane.hidden || r.wrap.querySelector(".vx-gsw__item").click();
      }));
    }, {
      signal
    }));
  }
  function mountFaqFilters() {
    let t = query("[data-vx-fq]");
    if (!t) return;
    let a = queryAll(".vx-fq__item", t),
      f = query(".vx-fq__empty", t),
      o = (c, n) => {
        let e = query(".vx-fq__a", c);
        if (c._anim && c._anim.cancel(), n) {
          c.open = !0;
          let m = e.scrollHeight;
          c._anim = e.animate([{
            height: "0px",
            opacity: 0
          }, {
            height: m + "px",
            opacity: 1
          }], {
            duration: 320,
            easing: "cubic-bezier(.2,.7,.3,1)"
          });
        } else {
          let m = e.scrollHeight;
          c._anim = e.animate([{
            height: m + "px",
            opacity: 1
          }, {
            height: "0px",
            opacity: 0
          }], {
            duration: 260,
            easing: "ease-in"
          }), c._anim.onfinish = () => {
            c.open = !1, c._anim = null;
          };
        }
      };
    a.forEach(c => {
      query("summary", c).addEventListener("click", n => {
        n.preventDefault();
        let e = !c.open || c._anim && c._anim.onfinish;
        a.forEach(m => {
          m !== c && m.open && o(m, !1);
        }), o(c, e);
      }, {
        signal
      });
    });
    let r = "all",
      p = "",
      h = () => {
        let c = 0;
        a.forEach(n => {
          let e = (r === "all" || n.dataset.topic === r) && (!p || n.textContent.toLowerCase().includes(p));
          n.hidden = !e, e && c++;
        }), f && (f.hidden = c > 0);
      };
    queryAll("[data-fq-topic]", t).forEach(c => c.addEventListener("click", () => {
      r = c.dataset.fqTopic, queryAll("[data-fq-topic]", t).forEach(n => n.setAttribute("aria-selected", String(n === c))), h();
    }, {
      signal
    }));
    let u = query("[data-fq-search]", t);
    u && u.addEventListener("input", () => {
      p = u.value.trim().toLowerCase(), h();
    }, {
      signal
    });
  }
  function mountBlogCarousel() {
    let t = query("[data-vx-bl]");
    if (!t) return;
    let a = query(".vx-bl__grid", t),
      f = query("[data-bl-prev]", t),
      o = query("[data-bl-next]", t);
    if (!a || !f || !o) return;
    let r = () => {
        f.disabled = a.scrollLeft <= 2, o.disabled = a.scrollLeft + a.clientWidth >= a.scrollWidth - 2;
      },
      p = u => {
        let c = a.querySelector(".vx-bl__card:not([hidden])");
        if (!c) return;
        let n = parseFloat(getComputedStyle(a).columnGap) || 0;
        a.scrollBy({
          left: u * (c.offsetWidth + n),
          behavior: "smooth"
        });
      };
    f.addEventListener("click", () => p(-1), {
      signal
    }), o.addEventListener("click", () => p(1), {
      signal
    }), a.addEventListener("scroll", r, {
      passive: !0,
      signal
    }), window.addEventListener("resize", r, {
      signal
    });
    let h = queryAll(".vx-bl__card", t);
    queryAll("[data-bl-cat]", t).forEach(u => u.addEventListener("click", () => {
      let c = u.dataset.blCat;
      queryAll("[data-bl-cat]", t).forEach(n => n.setAttribute("aria-selected", String(n === u))), t.classList.toggle("is-filtered", c !== "All"), h.forEach(n => {
        n.hidden = c !== "All" && n.dataset.cat !== c, n.classList.remove("is-in"), n.hidden || (n.offsetWidth, n.classList.add("is-in"));
      }), a.scrollLeft = 0, r();
    }, {
      signal
    })), r();
  }
  function mountChatAnimations() {
    let t = queryAll("[data-vx-chat]");
    if (!t.length) return;
    let a = o => {
      clearTimeout(o._t), o.classList.remove("is-play"), o.offsetWidth, o.classList.add("is-play");
      let r = parseInt(o.style.getPropertyValue("--n"), 10) || 4;
      o._t = setTimeout(() => a(o), r * 1100 + 6e3);
    };
    if (!("IntersectionObserver" in window)) {
      t.forEach(a);
      return;
    }
    let f = trackObserver(window.IntersectionObserver, o => o.forEach(r => {
      r.isIntersecting && !r.target.classList.contains("is-play") && a(r.target), r.isIntersecting || (clearTimeout(r.target._t), r.target.classList.remove("is-play"));
    }), {
      threshold: .25
    });
    t.forEach(o => f.observe(o));
  }
  function mountIndustryTabs() {
    let t = query("[data-vx-ind2]");
    if (!t) return;
    let a = queryAll("[data-ind]", t),
      f = queryAll("[data-pane]", t),
      o = 6500,
      r = 0,
      p = 0,
      h = !1,
      u = !1,
      c = (e, m) => {
        r = (e + a.length) % a.length, a.forEach((l, g) => {
          l.setAttribute("aria-selected", String(g === r)), l.tabIndex = g === r ? 0 : -1;
        }), f.forEach((l, g) => {
          l.hidden = g !== r;
        }), m && a[r].focus(), t.classList.remove("is-timing"), t.offsetWidth, h && !u && t.classList.add("is-timing"), n();
      },
      n = () => {
        clearTimeout(p), h && !u && (p = setTimeout(() => c(r + 1), o));
      };
    a.forEach((e, m) => {
      e.addEventListener("click", () => c(m), {
        signal
      }), e.addEventListener("keydown", l => {
        let g = {
          ArrowDown: 1,
          ArrowRight: 1,
          ArrowUp: -1,
          ArrowLeft: -1
        }[l.key];
        g && (l.preventDefault(), c(r + g, !0));
      }, {
        signal
      });
    }), t.addEventListener("pointerenter", () => {
      u = !0, t.classList.remove("is-timing"), clearTimeout(p);
    }, {
      signal
    }), t.addEventListener("pointerleave", () => {
      u = !1, c(r);
    }, {
      signal
    }), trackObserver(window.IntersectionObserver, ([e]) => {
      h = e.isIntersecting, h ? c(r) : (clearTimeout(p), t.classList.remove("is-timing"));
    }, {
      threshold: .3
    }).observe(t);
  }
  function mountTestimonials() {
    let t = query("[data-vx-tq]");
    if (!t) return;
    let a = queryAll("[data-q]", t),
      f = queryAll("[data-go]", t),
      o = query("[data-cur]", t),
      r = 7e3,
      p = 0,
      h = 0,
      u = !1,
      c = !1,
      n = l => {
        p = (l + a.length) % a.length, a.forEach((g, v) => {
          g.hidden = v !== p;
        }), f.forEach((g, v) => g.setAttribute("aria-selected", String(v === p))), o.textContent = String(p + 1).padStart(2, "0"), t.classList.remove("is-timing"), t.offsetWidth, clearTimeout(h), u && !c && (t.classList.add("is-timing"), h = setTimeout(() => n(p + 1), r));
      };
    queryAll("[data-dir]", t).forEach(l => l.addEventListener("click", () => n(p + Number(l.dataset.dir)), {
      signal
    })), f.forEach(l => l.addEventListener("click", () => n(Number(l.dataset.go)), {
      signal
    }));
    let e = query(".vx-tq__spot", t);
    e.addEventListener("pointerenter", () => {
      c = !0, clearTimeout(h), t.classList.remove("is-timing");
    }, {
      signal
    }), e.addEventListener("pointerleave", () => {
      c = !1, n(p);
    }, {
      signal
    });
    let m = query("[data-vx-count]", t);
    trackObserver(window.IntersectionObserver, ([l]) => {
      if (u = l.isIntersecting, u && !t.classList.contains("is-in")) {
        t.classList.add("is-in");
        let g = Number(m.dataset.vxCount),
          v = performance.now(),
          b = w => {
            let S = Math.min(1, (w - v) / 1200);
            m.textContent = (g * (1 - Math.pow(1 - S, 3))).toFixed(1), S < 1 && requestAnimationFrame(b);
          };
        requestAnimationFrame(b);
      }
      u ? n(p) : (clearTimeout(h), t.classList.remove("is-timing"));
    }, {
      threshold: .3
    }).observe(t);
  }
  function mountIntegrationDemo() {
    let t = query("[data-vx-int]");
    if (!t) return;
    let a = t.querySelector(".vx-int__view");
    a?.addEventListener("click", () => {
      let u = t.classList.toggle("vx-int--readable");
      a.setAttribute("aria-pressed", String(u)), a.textContent = u ? "Visual mode" : "View code";
    }, {
      signal
    });
    let f = "send",
      o = "curl",
      r = query("[data-ep]", t),
      p = () => {
        queryAll("[data-pane]", t).forEach(u => {
          let c = u.dataset.pane === `${f}:${o}`;
          c && u.hidden ? (u.hidden = !1, u.style.animation = "none", u.offsetWidth, u.style.animation = "") : c || (u.hidden = !0);
        }), queryAll("[data-res]", t).forEach(u => {
          u.hidden = u.dataset.res !== f;
        }), queryAll("[data-task]", t).forEach(u => u.setAttribute("aria-selected", String(u.dataset.task === f))), queryAll("[data-lang]", t).forEach(u => u.setAttribute("aria-selected", String(u.dataset.lang === o))), r.textContent = query(`[data-task="${f}"]`, t).dataset.path;
      };
    queryAll("[data-task]", t).forEach(u => u.addEventListener("click", () => {
      f = u.dataset.task, p();
    }, {
      signal
    })), queryAll("[data-lang]", t).forEach(u => u.addEventListener("click", () => {
      o = u.dataset.lang, p();
    }, {
      signal
    }));
    let h = query("[data-copy]", t);
    h?.addEventListener("click", async () => {
      let u = query(`[data-pane="${f}:${o}"]`, t),
        c = queryAll("code", u).map(n => n.textContent).join(`
`);
      try {
        await navigator.clipboard.writeText(c);
      } catch {}
      h.classList.add("is-done"), query("span", h).textContent = "Copied", setTimeout(() => {
        h.classList.remove("is-done"), query("span", h).textContent = "Copy";
      }, 1600);
    }, {
      signal
    }), trackObserver(window.IntersectionObserver, ([u], c) => {
      if (u.isIntersecting) {
        let n = query(`[data-pane="${f}:${o}"]`, t);
        n.hidden = !0, p(), c.disconnect();
      }
    }, {
      threshold: .3
    }).observe(t);
  }
  function mountGrowthDiagrams() {
    if (reduceMotion) return;
    let t = queryAll("[data-vx-ganim]");
    if (!t.length) return;
    let a = null,
      f = !1,
      o = (n, e) => e.reduce((m, l) => m ? m.childNodes[l] : null, n),
      r = (n, e) => {
        let m = document.createElementNS(e.namespaceURI, e.tagName);
        return m.innerHTML = n, [...m.childNodes];
      },
      p = (n, e, m) => {
        for (let [l, g, v, b] of e) {
          let w = o(n, g);
          if (!w) return !1;
          let S = l === "a" ? b : v,
            P = typeof S == "number" ? m[S] : S;
          l === "a" ? P === null ? w.removeAttribute(v) : w.setAttribute(v, P) : l === "t" ? w.data = P : l === "h" ? w.innerHTML = P : l === "r" && w.replaceWith(...r(P, w.parentNode));
        }
        return !0;
      },
      h = n => {
        let e = a[Number(n.dataset.vxGanim)];
        if (!e) return;
        let m = 0,
          l = () => {
            if (!n.getClientRects().length || document.hidden) {
              setTimeout(l, 600);
              return;
            }
            p(n, e.steps[m], e.strings) && (m = (m + 1) % e.steps.length, setTimeout(l, Math.max(200, e.durs[m] || 1500)));
          };
        setTimeout(l, e.durs[0] || 1500);
      },
      u = async () => {
        if (!f) {
          f = !0;
          try {
            let n = await fetch(t[0].closest("[data-vx-growth-data]").dataset.vxGrowthData);
            if (!n.ok) return;
            a = await n.json();
          } catch {
            return;
          }
          t.forEach(h);
        }
      },
      c = trackObserver(window.IntersectionObserver, n => {
        n.some(e => e.isIntersecting) && (u(), c.disconnect());
      }, {
        rootMargin: "200px"
      });
    t.forEach(n => c.observe(n));
  }
  function mountProductFilters() {
    let t = query("[data-vx-filter]");
    if (!t) return;
    let a = queryAll("[data-vx-filter-target] [data-cat]");
    queryAll("button", t).forEach(f => f.addEventListener("click", () => {
      queryAll("button", t).forEach(r => r.setAttribute("aria-selected", String(r === f)));
      let o = f.dataset.filter;
      a.forEach(r => {
        let p = o !== "all" && r.dataset.cat !== o;
        r.classList.toggle("is-filtered-out", p), p || (r.classList.remove("is-in"), r.offsetWidth, r.classList.add("is-in"));
      });
    }, {
      signal
    }));
  }
  function mountProductHeroSplash() {
    let t = query(".vx-hero--product"),
      a = t?.querySelector(".vx-hero__bg");
    if (!a || a.querySelector(".vx-product-splash")) return;
    let f = matchMedia("(prefers-reduced-motion: reduce)"),
      o = document.createElement("canvas"),
      r = o.getContext("2d");
    if (!r) return;
    o.className = "vx-product-splash", o.setAttribute("aria-hidden", "true"), Object.assign(o.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      display: "block",
      pointerEvents: "none",
      zIndex: "1"
    }), a.append(o);
    signal.addEventListener("abort", () => o.remove(), {
      once: true
    });
    let p = getComputedStyle(t).getPropertyValue("--brand").trim(),
      u = /\/products\/whatsapp-/i.test(location.pathname) ? ["#138347", "#25D366"] : [/^#[0-9a-f]{6}$/i.test(p) ? p : "#038FDF"],
      c = i => [1, 3, 5].map(s => parseInt(i.slice(s, s + 2), 16)),
      n = u.map(c),
      e = [],
      m = 0,
      l = null,
      g = 0,
      v = 0;
    function b() {
      g = o.clientWidth, v = o.clientHeight;
      let i = Math.min(1, 1400 / Math.max(g, v, 1));
      o.width = Math.max(1, Math.round(g * i)), o.height = Math.max(1, Math.round(v * i)), r.setTransform(o.width / Math.max(g, 1), 0, 0, o.height / Math.max(v, 1), 0, 0);
    }
    function w(i) {
      if (m = 0, r.clearRect(0, 0, g, v), f.matches || document.hidden) {
        e = [], l = null;
        return;
      }
      e = e.filter(s => i - s.t < 950);
      for (let s of e) {
        let L = (i - s.t) / 950,
          T = s.r * (1 + L * .65),
          C = s.a * (1 - L) ** 2,
          I = s.x + s.dx * L,
          F = s.y + s.dy * L,
          M = r.createRadialGradient(I, F, 0, I, F, T);
        M.addColorStop(0, `rgba(${s.c.join(",")},${C})`), M.addColorStop(.45, `rgba(${s.c.join(",")},${C * .55})`), M.addColorStop(1, `rgba(${s.c.join(",")},0)`), r.fillStyle = M, r.fillRect(I - T, F - T, T * 2, T * 2);
      }
      e.length && (m = requestAnimationFrame(w));
    }
    function S(i, s = !1) {
      if (f.matches || document.hidden) return;
      let L = o.getBoundingClientRect(),
        T = i.clientX - L.left,
        C = i.clientY - L.top;
      if (T < 0 || C < 0 || T > L.width || C > L.height) {
        l = null;
        return;
      }
      let I = performance.now();
      if (!s && l && Math.hypot(T - l.x, C - l.y) < 18) return;
      let F = l ? T - l.x : 0,
        M = l ? C - l.y : 0;
      e.push({
        x: T,
        y: C,
        t: I,
        r: s ? 108 : 76,
        a: s ? .15 : .095,
        c: n[e.length % n.length],
        dx: Math.max(-22, Math.min(22, F * .35)),
        dy: Math.max(-22, Math.min(22, M * .35))
      }), e.length > 18 && e.shift(), l = {
        x: T,
        y: C
      }, m || (m = requestAnimationFrame(w));
    }
    let P = i => {
        i.pointerType !== "touch" && S(i);
      },
      G = i => {
        i.target.closest?.("a,button,input,textarea,select") || S(i, !0);
      },
      H = () => {
        l = null;
      };
    trackObserver(window.ResizeObserver, b).observe(a), b(), t.addEventListener("pointermove", P, {
      passive: !0,
      signal
    }), t.addEventListener("pointerdown", G, {
      passive: !0,
      signal
    }), t.addEventListener("pointerleave", H, {
      signal
    });
    let d = t.querySelector(".vx-hero__grid");
    d && getComputedStyle(d).zIndex === "auto" && (d.style.zIndex = "2");
  }
  mountProductFilters();
  // Product hero animation disabled: no hero animation on product/ads/channel pages.
  mountInteractiveGrids();
  mountChannelRail();
  mountChannelPagination();
  mountRevealAndCounters();
  mountGrowthStages();
  fitMobileGrowthCards();
  mountGrowthCarousel();
  mountFaqFilters();
  mountBlogCarousel();
  mountChatAnimations();
  mountIndustryTabs();
  mountTestimonials();
  mountIntegrationDemo();
  mountGrowthDiagrams();
  root.addEventListener("vx:wheel-select", event => selectChannel(event.detail), {
    signal
  });
};
