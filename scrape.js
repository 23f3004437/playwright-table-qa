const { chromium } = require("playwright");

const seeds = [61, 62, 63, 64, 65, 66, 67, 68, 69, 70];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let grandTotal = 0;

  for (const seed of seeds) {
    const url = `https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;
    await page.goto(url, { waitUntil: "networkidle" });

    // Grab all table cell text, across all tables on the page
    const numbers = await page.$$eval("table td, table th", (cells) =>
      cells
        .map((c) => c.textContent.trim())
        .filter((t) => t !== "" && !isNaN(t))
        .map(Number)
    );

    const seedTotal = numbers.reduce((a, b) => a + b, 0);
    console.log(`Seed ${seed}: ${numbers.length} numeric cells, subtotal = ${seedTotal}`);
    grandTotal += seedTotal;
  }

  console.log(`TOTAL SUM ACROSS ALL SEEDS = ${grandTotal}`);

  await browser.close();
})();