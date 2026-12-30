(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const observe = "IntersectionObserver" in window;
    // Keep every section visible even if the observer fires late or never.
    // Only decorate entries below the fold when they come into view.
    if (observe && !reduce.matches) {
        const reveal = new IntersectionObserver(entries => {
            for (const {target, isIntersecting} of entries) {
                if (isIntersecting) {
                    target.classList.add("entered");
                    reveal.unobserve(target);
                }
            }
        }, {rootMargin: "80px"});
        for (const el of document.querySelectorAll("[data-reveal]")) {
            if (el.closest("#download, :target") || el.matches("a") || el.querySelector("a, button") ||
                el.getBoundingClientRect().top <= innerHeight) continue;
            reveal.observe(el);
        }
    }

    for (const section of document.querySelectorAll("[data-story-carousel]")) {
        const frames = [...section.querySelectorAll("[data-story-frame]")];
        const dots = [...section.querySelectorAll("[data-story-dot]")];
        const device = section.querySelector("[data-story-device]");
        const status = section.querySelector("[data-story-status]");
        const controls = section.querySelector(".story-controls");
        const pause = controls.querySelector("[data-pause]");
        if (frames.length < 2 || !device || dots.length !== frames.length) continue;
        const interval = 5200;
        section.style.setProperty("--story-duration", interval + "ms");
        let index = 0, visible = !observe, hover = false, paused = reduce.matches;
        let timer, start, startedAt = null, remaining = interval;
        function resetProgress() {
            clearTimeout(timer);
            startedAt = null;
            remaining = interval;
        }
        function schedule() {
            const playing = visible && !hover && !paused && !document.hidden;
            // The CSS progress indicator pauses in place. Count only the time
            // this frame actually spent playing, including across nested pauses.
            if (playing && startedAt === null) {
                startedAt = performance.now();
                timer = setTimeout(() => select(index + 1), remaining);
            } else if (!playing && startedAt !== null) {
                clearTimeout(timer);
                remaining = Math.max(0, remaining - (performance.now() - startedAt));
                startedAt = null;
            }
            section.classList.toggle("is-manual-paused", !playing);
            pause.textContent = paused ? "▶" : "Ⅱ";
            pause.setAttribute("aria-label", paused ? pause.dataset.play : pause.dataset.pause);
        }
        function select(value, manual = false) {
            if (manual) paused = true;
            const next = (value + frames.length) % frames.length;
            if (next !== index) {
                resetProgress();
                index = next;
            }
            frames.forEach((frame, i) => {
                frame.classList.toggle("active", i === index);
                frame.setAttribute("aria-hidden", String(i !== index));
                dots[i].classList.toggle("active", i === index);
                dots[i].classList.toggle("visited", i < index);
                dots[i].setAttribute("aria-current", String(i === index));
            });
            status.textContent = frames[index].dataset.label;
            schedule();
        }
        controls.querySelector("[data-story-prev]").addEventListener("click", () => select(index - 1, true));
        controls.querySelector("[data-story-next]").addEventListener("click", () => select(index + 1, true));
        dots.forEach((dot, i) => dot.addEventListener("click", () => select(i, true)));
        pause.addEventListener("click", () => { paused = !paused; schedule(); });
        device.addEventListener("pointerdown", e => { if (e.isPrimary) start = e.clientX; });
        device.addEventListener("pointercancel", () => { start = undefined; });
        device.addEventListener("pointerup", e => {
            if (!e.isPrimary) return;
            const delta = e.clientX - start;
            start = undefined;
            if (Math.abs(delta) > 38) select(index + (delta < 0 ? 1 : -1), true);
        });
        device.addEventListener("pointerenter", e => {
            if (e.pointerType === "mouse") { hover = true; schedule(); }
        });
        device.addEventListener("pointerleave", e => {
            if (e.pointerType === "mouse") { hover = false; schedule(); }
        });
        document.addEventListener("visibilitychange", schedule);
        if (observe) {
            const observer = new IntersectionObserver(entries => {
                visible = entries[entries.length - 1].isIntersecting;
                schedule();
            });
            observer.observe(device);
        }
        if (reduce.addEventListener) reduce.addEventListener("change", () => {
            // Reduced motion removes the CSS animation entirely. Its return
            // creates a fresh indicator. Leave manual playback up to the user.
            if (reduce.matches) paused = true;
            resetProgress();
            schedule();
        });
        select(0);
        controls.hidden = false;
    }
})();
