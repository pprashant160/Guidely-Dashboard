// Fallback proxy used by the dashboard if the browser cannot read the Google Sheet directly.
const SHEET_ID = process.env.SHEET_ID || "1SoE5EuvEIe7VA7DQyL-i9woFeZFHncDg3lJ2_1F2Blc";
const ALLOWED = ["DOD Attempt", "Mock Attempt", "Live Test Attempt", "Practice Attempt"];

module.exports = async (req, res) => {
  const name = String(req.query.name || "");
  if (!ALLOWED.includes(name)) return res.status(400).send("Unknown tab");
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=0&sheet=${encodeURIComponent(name)}`;
  try {
    const r = await fetch(url);
    const text = await r.text();
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.status(r.ok ? 200 : 502).send(text);
  } catch (e) {
    res.status(502).send("Could not reach Google Sheets");
  }
};
