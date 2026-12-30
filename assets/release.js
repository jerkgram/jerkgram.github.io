// Static pages always link to the tag. Enable direct installation only when
// the independently served release pointer matches this page's entire record.
(() => {
    const card = document.querySelector("[data-release-card]");
    const expected = JSON.parse(document.getElementById("release-record").textContent);
    const link = card.querySelector("[data-release-download]");
    const abort = new AbortController();
    const timeout = setTimeout(() => abort.abort(), 5000);
    async function checkRelease() {
        try {
            const response = await fetch("/latest.json", {
                cache: "no-store", credentials: "omit", redirect: "error", signal: abort.signal
            });
            if (!response.ok) throw new Error("release");
            const config = await response.json();
            if (!config || !Object.keys(expected).every(key => config[key] === expected[key])) {
                throw new Error("release");
            }
            link.href = expected.downloadUrl;
            link.querySelector(".release-action-name").textContent = link.dataset.label;
            link.querySelector(".release-action-arrow").textContent = "↓";
            card.querySelector("[data-release-sidestore]").href =
                "sidestore://source?url=" + encodeURIComponent(expected.sideStoreSourceUrl);
            card.querySelector("[data-stores]").hidden = false;
            card.dataset.state = "live";
        } catch {
            card.dataset.state = "unavailable";
            card.querySelector("[data-release-error]").hidden = false;
        } finally {
            clearTimeout(timeout);
        }
    }
    checkRelease();

    const feedback = card.querySelector("[data-copy-result]");
    let reset;
    for (const button of card.querySelectorAll("[data-copy]")) {
        const value = card.querySelector(button.dataset.copy === "sha"
            ? "[data-release-detail-sha]" : "[data-altstore-source-url]");
        button.hidden = false;
        button.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(value.textContent.trim());
                feedback.textContent = feedback.dataset.success;
            } catch {
                const selection = window.getSelection();
                if (selection) selection.selectAllChildren(value);
                feedback.textContent = feedback.dataset.failed;
            }
            clearTimeout(reset);
            const label = button.dataset.original || button.textContent;
            button.dataset.original = label;
            button.textContent = feedback.textContent;
            reset = setTimeout(() => {
                card.querySelectorAll("[data-original]").forEach(b => b.textContent = b.dataset.original);
                feedback.textContent = "";
            }, 2000);
        });
    }
})();
