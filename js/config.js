const SOL_MINT = "So11111111111111111111111111111111111111112";

const CONFIG = {
  name: "Gooooal!",
  symbol: "$GOOOOAL",
  tokenMint: "JB8RkYzp4ZLCHXZ6cBqKas1gV7qcjgczu2XTSibGpump",
  pairAddress: "",
  xUrl: "https://x.com/GOOOOAL26",
  bio: "GOOOOOAL! ⚽ WC2026 goal scream on chain. Every goal = gains! #Gooooal",
  chartId() {
    return this.pairAddress || this.tokenMint;
  },
  get pumpSwapUrl() {
    return `https://swap.pump.fun/?input=${SOL_MINT}&output=${this.tokenMint}`;
  },
  get pumpFunUrl() {
    return `https://pump.fun/coin/${this.tokenMint}`;
  },
  get dexScreenerUrl() {
    return `https://dexscreener.com/solana/${this.chartId()}`;
  },
  get dexScreenerEmbedUrl() {
    const id = this.chartId();
    return `https://dexscreener.com/solana/${id}?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartDefaultOnMobile=1&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15`;
  },
};
