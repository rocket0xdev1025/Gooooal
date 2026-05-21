(function () {
  const cfg = CONFIG;

  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.dataset.config;
    if (cfg[key] !== undefined) el.textContent = cfg[key];
  });

  document.querySelectorAll("[data-href='buy']").forEach((el) => {
    el.href = cfg.pumpSwapUrl;
  });

  document.querySelectorAll("[data-href='chart']").forEach((el) => {
    el.href = cfg.dexScreenerUrl;
  });

  document.querySelectorAll("[data-href='x']").forEach((el) => {
    el.href = cfg.xUrl;
  });

  const caEls = document.querySelectorAll("[data-ca-display]");
  caEls.forEach((el) => {
    el.textContent = cfg.tokenMint;
  });

  const footerCa = document.getElementById("footer-ca-link");
  if (footerCa) {
    footerCa.href = cfg.pumpFunUrl;
    footerCa.textContent = cfg.tokenMint;
  }

  document.querySelectorAll(".copy-ca-button").forEach((copyBtn) => {
    const targetId = copyBtn.dataset.copyTarget;
    const caEl = targetId ? document.getElementById(targetId) : null;
    if (!caEl) return;

    copyBtn.addEventListener("click", async () => {
      const address = cfg.tokenMint;
      if (!address) return;
      try {
        await navigator.clipboard.writeText(address);
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = address;
        textarea.setAttribute("readonly", "");
        textarea.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      copyBtn.textContent = "Copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 1400);
    });
  });

  async function resolvePairAddress() {
    if (cfg.pairAddress) return cfg.pairAddress;
    try {
      const res = await fetch(
        `https://api.dexscreener.com/latest/dex/tokens/${cfg.tokenMint}`
      );
      if (!res.ok) return cfg.tokenMint;
      const data = await res.json();
      const pairs = (data.pairs || []).filter((p) => p.chainId === "solana");
      if (!pairs.length) return cfg.tokenMint;
      const pumpswap = pairs.filter((p) => p.dexId === "pumpswap");
      const pool = (pumpswap.length ? pumpswap : pairs).sort(
        (a, b) => (b.liquidity?.usd || 0) - (a.liquidity?.usd || 0)
      )[0];
      return pool?.pairAddress || cfg.tokenMint;
    } catch {
      return cfg.tokenMint;
    }
  }

  async function loadChart() {
    const iframe = document.getElementById("chart-embed");
    const placeholder = document.getElementById("chart-placeholder");
    if (!iframe) return;

    const pairId = await resolvePairAddress();
    cfg.pairAddress = pairId;
    iframe.src = `https://dexscreener.com/solana/${pairId}?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartDefaultOnMobile=1&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15`;
    document.querySelectorAll("[data-href='chart']").forEach((el) => {
      el.href = cfg.dexScreenerUrl;
    });

    iframe.addEventListener("load", () => {
      placeholder?.classList.add("hidden");
    });
  }

  loadChart();

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
