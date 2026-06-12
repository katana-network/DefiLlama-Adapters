const { sumTokensExport } = require("../helper/unwrapLPs")

module.exports = {
  methodology: "TVL from vault bridge deposits on Katana Network",
  katana: {
    tvl: sumTokensExport({
      owners: ["0x62230CeA619F734cc215bB8074bbF07bE4Eb633e"],
      tokens: ["0x203A662b0BD271A6ed5a60EdFbd04bFce608FD36"],
    }),
  },
}