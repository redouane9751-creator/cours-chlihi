:root {
  --bg: #f1f5f9;
  --card: #ffffff;
  --ink: #0f172a;
  --muted: #475569;
  --blue: #1d4ed8;
  --teal: #0f766e;
  --amber: #b45309;
  --purple: #6d28d9;
  --line: #cbd5e1;
}
* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background: var(--bg); color: var(--ink); line-height: 1.6; }
.container { width: min(1120px, 92%); margin: 0 auto; }
.hero { background: linear-gradient(135deg, #1e3a8a, #0f766e); color: #fff; padding: 2.2rem 0; }
.badge { background: rgba(255,255,255,.18); padding: .25rem .75rem; border-radius: 999px; font-size: .85rem; }
.hero h1 { margin: .6rem 0 .3rem; font-size: clamp(1.6rem, 3vw, 2.3rem); }
.toolbar { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.2rem; }
.btn { border: 0; padding: .6rem 1.1rem; border-radius: 8px; font-weight: 700; cursor: pointer; background: rgba(255,255,255,.2); color: #fff; }
.btn.active, .btn:hover { background: #fff; color: var(--ink); }
#searchInput { flex: 1; min-width: 220px; padding: .6rem .9rem; border-radius: 8px; border: 0; }
main { padding: 2rem 0 3rem; }
.tab-content { display: none; }
.tab-content.active { display: block; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 1.2rem; }
.card { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 1.25rem; }
.card.blue { border-top: 5px solid var(--blue); }
.card.teal { border-top: 5px solid var(--teal); }
.card.amber { border-top: 5px solid var(--amber); }
.card.purple { border-top: 5px solid var(--purple); }
table { width: 100%; border-collapse: collapse; margin-top: .75rem; font-size: .92rem; }
th, td { border: 1px solid var(--line); padding: .45rem .55rem; text-align: center; }
th { background: #e2e8f0; }
.ex-card { background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 1.2rem; margin-bottom: 1rem; }
.ex-head { display: flex; justify-content: space-between; align-items: center; gap: .75rem; flex-wrap: wrap; }
.toggle { background: var(--blue); color: #fff; border: 0; padding: .45rem .85rem; border-radius: 8px; cursor: pointer; font-weight: 600; }
.sol { display: none; margin-top: .9rem; padding: .9rem; background: #f8fafc; border-left: 4px solid var(--teal); border-radius: 6px; }
.sol.open { display: block; }
.graph-box { margin-top: 1.2rem; background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 1.25rem; }
