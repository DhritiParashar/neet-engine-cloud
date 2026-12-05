/* GOALISB_UNIFIED_TAB4_PROCTORED_ARCHITECTURE_V3 (NEET) */
(function () {
  const CFG = {"repo": "neet_engine_cloud", "code": "NEET", "studio": "GOALisB NEET Master Studio", "disclaimer": "NEET-UG is conducted by the National Testing Agency (NTA). GOALisB is an independent test-preparation platform and is not affiliated with, endorsed, or approved by NTA or NMC.", "default_track": {"key": "NEET_UG", "badge": "GOALISB 720 NEET-UG SIMULATOR (180 QS)", "title": "Full GOALisB NEET-UG Simulation (180 Qs \u2022 200 Mins)", "sub": "Physics (45 Qs) + Chemistry (45 Qs) + Botany (45 Qs) + Zoology (45 Qs) on the 720-mark scale (+4/-1).", "qs": 180, "mins": 200, "maxMarks": 720, "sections": [["PHYSICS", "Physics (45 Qs)", 45], ["CHEMISTRY", "Chemistry (45 Qs)", 45], ["BOTANY", "Botany (45 Qs)", 45], ["ZOOLOGY", "Zoology (45 Qs)", 45]]}, "alt_tracks": []};

  function getActiveTrack() {
    let tr = CFG.default_track;
    document.querySelectorAll("button").forEach(b => {
      if ((b.className || "").includes("bg-indigo-600") || (b.className || "").includes("bg-emerald-600")) {
        const t = (b.textContent || "").trim();
        for (const alt of CFG.alt_tracks) {
          if (new RegExp(alt.match.replace(/^\/|\/[gimuy]*$/g, ""), "i").test(t)) tr = alt;
        }
      }
    });
    return tr;
  }

  function cleanText(s) {
    return String(s || "").replace(/\[(?:GRE|GMAT|CAT|NTA|OFFICIAL|GOALisB\s*805\s*Pool)[^\]]*\]\s*/gi, "").replace(/\s+/g, " ").trim();
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }

  function getHistory() {
    try { return JSON.parse(localStorage.getItem("goalisb_tab4_v3_" + CFG.code) || "[]"); } catch (_) { return []; }
  }

  function saveHistory(arr) {
    try { localStorage.setItem("goalisb_tab4_v3_" + CFG.code, JSON.stringify(arr.slice(0, 30))); } catch (_) {}
  }

  window.openUnifiedTab4Pdf = function (idx) {
    const rec = getHistory()[idx || 0];
    if (!rec) return;
    const rowsHtml = (rec.items || []).map((it, i) => `
      <div style="border:1px solid #cbd5e1;border-radius:10px;padding:11px 14px;margin-bottom:9px;page-break-inside:avoid;">
        <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#4f46e5;margin-bottom:4px;">
          <span>Question ${i + 1} of ${rec.items.length} &bull; ${it.sectionLabel} (MCQ +4/-1)</span>
          <span style="color:${it.status === "Correct" ? "#047857" : (it.status === "Incorrect" ? "#dc2626" : "#64748b")};">${it.status} (${it.marks > 0 ? "+" + it.marks : it.marks} Marks) &bull; Latency: ${fmtTime(it.latencySec || 0)}</span>
        </div>
        <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:5px;">${it.prompt}</div>
        <div style="font-size:12px;color:#1e293b;"><strong>Your Submitted Response:</strong> ${it.userAns || "(No response submitted)"} &nbsp;|&nbsp; <strong style="color:#047857;">Correct Answer:</strong> ${it.correctAns}</div>
        ${it.explanation ? `<div style="font-size:11.5px;color:#475569;margin-top:4px;"><strong>Solution:</strong> ${it.explanation}</div>` : ""}
      </div>
    `).join("");

    const secRows = (rec.sectionSummary || []).map(s => `
      <tr>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;font-weight:700;">${s.name}</td>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">${s.total} Qs</td>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">${s.c}C / ${s.w}W / ${s.u}U</td>
        <td style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;font-weight:800;">${s.marks} / ${s.maxMarks}</td>
      </tr>
    `).join("");

    const title = `GOALisB_${CFG.code}_Score_Report_${rec.serialId}_Candidate`;
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title></head>
<body style="font-family:system-ui,-apple-system,sans-serif;max-width:920px;margin:20px auto;padding:0 16px;color:#0f172a;">
  <div style="border-bottom:2.5px solid #4f46e5;padding-bottom:12px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:flex-start;">
    <div>
      <div style="font-size:11px;font-weight:800;color:#4f46e5;text-transform:uppercase;">${CFG.studio} &bull; DIAGNOSTIC SCORE REPORT</div>
      <h1 style="margin:4px 0;font-size:21px;font-weight:900;">${rec.trackTitle}</h1>
      <div style="font-size:12px;color:#475569;">Assessment Serial ID: <strong>${rec.serialId}</strong> &bull; Date: ${rec.dateStr}</div>
    </div>
    <div style="text-align:right;background:#eef2ff;border:1px solid #c7d2fe;border-radius:10px;padding:8px 14px;">
      <div style="font-size:10px;font-weight:800;color:#4338ca;">SCORE AWARDED</div>
      <div style="font-size:20px;font-weight:900;color:#1e1b4b;">${rec.score} / ${rec.maxMarks}</div>
    </div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px;text-align:center;">
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">TIME ALLOCATED</div><div style="font-size:16px;font-weight:800;">${rec.mins}m 00s</div></div>
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">TIME TAKEN</div><div style="font-size:16px;font-weight:800;">${fmtTime(rec.timeTakenSec)}</div></div>
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">ACCURACY</div><div style="font-size:16px;font-weight:800;color:#4f46e5;">${rec.accuracy}% (${rec.c}C/${rec.w}W/${rec.u}U)</div></div>
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px;"><div style="font-size:10px;font-weight:800;color:#64748b;">PACE PER Q</div><div style="font-size:16px;font-weight:800;">${rec.paceSec}s/Q</div></div>
  </div>
  <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:18px;">
    <thead><tr style="background:#f1f5f9;"><th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:left;">SECTION</th><th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">QUESTIONS</th><th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">CORRECT / WRONG / UNATTEMPTED</th><th style="padding:8px 10px;border:1px solid #cbd5e1;text-align:center;">MARKS AWARDED</th></tr></thead>
    <tbody>${secRows}</tbody>
  </table>
  <h2 style="font-size:15px;font-weight:900;margin-bottom:10px;">EVALUATED ANSWER SCRIPT &amp; VERIFIED SOLUTIONS (${rec.items.length} QUESTIONS)</h2>
  ${rowsHtml}
  <footer style="margin-top:20px;padding-top:10px;border-top:1px solid #cbd5e1;font-size:10px;color:#64748b;text-align:center;">${CFG.disclaimer}</footer>
  <script>window.onload=function(){window.print();};</script>
</body></html>`;
    const w = window.open("", "_blank", "width=1050,height=840");
    if (w) { w.document.write(html); w.document.close(); }
  };

  window.startUnifiedTab4Mock = async function () {
    const tr = getActiveTrack();
    const hist = getHistory();
    const serialId = `${CFG.code}-${tr.key}-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-#0${hist.length + 1}`;
    let pool = [];
    try {
      const r = await fetch("/api/questions?limit=500");
      const d = await r.json();
      pool = Array.isArray(d) ? d : (d.questions || d.items || []);
    } catch (_) {}

    const seen = new Set();
    const norm = pool.map((q, i) => {
      const prompt = cleanText(q.prompt || q.question || q.q || `${CFG.code} Practice Item #${i + 1}`);
      let opts = Array.isArray(q.options) ? q.options.map(cleanText) : [];
      if (!opts.length && q.options_json) { try { opts = JSON.parse(q.options_json).map(cleanText); } catch (_) {} }
      if (!opts.length) opts = ["Option A", "Option B", "Option C", "Option D"];
      const rawA = cleanText(q.answer ?? q.correct_answer ?? "");
      const ans = (/^[0-3]$/.test(rawA) && opts[Number(rawA)]) ? opts[Number(rawA)] : (rawA || opts[0]);
      return { section: String(q.section || q.subject || "CORE").toUpperCase(), prompt, options: opts, answer: ans, explanation: cleanText(q.explanation || q.solution || "") };
    }).filter(it => { const k = it.prompt.slice(0, 75).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });

    const qs = [];
    tr.sections.forEach(([secCode, secLabel, cnt]) => {
      let bucket = norm.filter(x => x.section.includes(secCode));
      if (!bucket.length) bucket = norm.slice();
      for (let i = 0; i < cnt; i++) {
        const item = bucket[i % bucket.length] || { prompt: `${secLabel} Problem #${i + 1}`, options: ["A", "B", "C", "D"], answer: "A", explanation: "" };
        qs.push({ ...item, secCode, secLabel });
      }
    });

    const st = { idx: 0, ans: new Array(qs.length).fill(null), lat: new Array(qs.length).fill(0), totalLeft: tr.mins * 60, startMs: Date.now() };
    const overlay = document.createElement("div");
    overlay.style.cssText = "position:fixed;inset:0;z-index:99995;background:rgba(241,245,249,0.96);backdrop-filter:blur(4px);overflow-y:auto;padding:24px 16px;";
    document.body.appendChild(overlay);

    function finish(save) {
      clearInterval(tid);
      overlay.remove();
      if (!save) return;
      let c = 0, w = 0, u = 0, score = 0;
      const secStats = {};
      const items = qs.map((q, i) => {
        const ua = st.ans[i];
        const unatt = ua === null || String(ua).trim() === "";
        const ok = !unatt && String(ua).trim().toLowerCase() === String(q.answer).trim().toLowerCase();
        const marks = unatt ? 0 : (ok ? 4 : -1);
        if (unatt) u++; else if (ok) c++; else w++;
        score += marks;
        if (!secStats[q.secCode]) secStats[q.secCode] = { name: q.secLabel, total: 0, c: 0, w: 0, u: 0, marks: 0, maxMarks: 0 };
        secStats[q.secCode].total++; secStats[q.secCode].maxMarks += 4; secStats[q.secCode].marks += marks;
        if (unatt) secStats[q.secCode].u++; else if (ok) secStats[q.secCode].c++; else secStats[q.secCode].w++;
        return { sectionLabel: q.secLabel, prompt: q.prompt, userAns: unatt ? "" : String(ua), correctAns: q.answer, explanation: q.explanation, status: unatt ? "Unattempted" : (ok ? "Correct" : "Incorrect"), marks, latencySec: st.lat[i] };
      });
      const att = c + w;
      const accuracy = att ? Math.round((c / att) * 100) : 0;
      const timeTakenSec = Math.max(1, Math.round((Date.now() - st.startMs) / 1000));
      saveHistory([{ serialId, trackTitle: tr.title, dateStr: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }), score, maxMarks: tr.maxMarks, c, w, u, accuracy, mins: tr.mins, timeTakenSec, paceSec: (timeTakenSec / qs.length).toFixed(1), sectionSummary: Object.values(secStats), items }, ...getHistory()]);
      window.renderUnifiedTab4Lobby();
    }

    function draw() {
      const q = qs[st.idx];
      const done = st.ans.filter(x => x !== null).length;
      const cur = st.ans[st.idx];
      overlay.innerHTML = `
        <div style="max-width:940px;margin:28px auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:24px;padding:30px 34px;box-shadow:0 20px 50px rgba(15,23,42,0.08);">
          <div style="font-size:11px;font-weight:800;color:#4f46e5;text-transform:uppercase;">${tr.badge} &bull; PROCTORED EXAM ACTIVE</div>
          <div style="font-size:16px;font-weight:900;color:#0f172a;margin-top:4px;">Question ${st.idx + 1} of ${qs.length} <span style="font-weight:500;color:#475569;">(${q.secLabel} &bull; MCQ (+4 / -1) &bull; ${done}/${qs.length} Answered)</span></div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:16px 0 22px 0;">
            <span id="ut4-lat" style="padding:6px 14px;border-radius:999px;background:#eef2ff;color:#4338ca;font-size:12px;font-weight:800;">Q Latency: ${fmtTime(st.lat[st.idx])}</span>
            <span id="ut4-left" style="padding:6px 14px;border-radius:999px;background:#fef3c7;color:#b45309;font-size:12px;font-weight:800;">Total Left: ${fmtTime(st.totalLeft)}</span>
            <button type="button" id="ut4-prev" ${st.idx === 0 ? "disabled" : ""} style="padding:6px 14px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;font-size:12px;font-weight:800;cursor:pointer;">&larr; Prev</button>
            <button type="button" id="ut4-next" style="padding:6px 16px;border-radius:999px;border:none;background:#4f46e5;color:#ffffff;font-size:12px;font-weight:800;cursor:pointer;">Next &rarr;</button>
            <button type="button" id="ut4-exit" style="padding:6px 14px;border-radius:999px;border:1px solid #fecaca;background:#ffffff;color:#dc2626;font-size:12px;font-weight:800;cursor:pointer;">Exit Without Submission</button>
            <button type="button" id="ut4-sub" style="padding:6px 16px;border-radius:999px;border:none;background:#047857;color:#ffffff;font-size:12px;font-weight:800;cursor:pointer;">Submit Mock</button>
          </div>
          <div style="font-size:16px;font-weight:600;color:#0f172a;line-height:1.55;margin-bottom:20px;">${q.prompt}</div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${q.options.map((opt, oi) => `<button type="button" data-oi="${oi}" style="width:100%;text-align:left;padding:14px 18px;border-radius:14px;border:${cur === opt ? "2px solid #4f46e5" : "1px solid #cbd5e1"};background:${cur === opt ? "#eef2ff" : "#ffffff"};font-size:14px;cursor:pointer;display:flex;gap:12px;"><strong>${String.fromCharCode(65 + oi)}.</strong><span>${opt}</span></button>`).join("")}
          </div>
        </div>`;
      overlay.querySelectorAll("[data-oi]").forEach(b => b.onclick = () => { st.ans[st.idx] = q.options[Number(b.getAttribute("data-oi"))]; draw(); });
      overlay.querySelector("#ut4-prev").onclick = () => { if (st.idx > 0) { st.idx--; draw(); } };
      overlay.querySelector("#ut4-next").onclick = () => { if (st.idx < qs.length - 1) { st.idx++; draw(); } };
      overlay.querySelector("#ut4-exit").onclick = () => finish(false);
      overlay.querySelector("#ut4-sub").onclick = () => finish(true);
    }

    const tid = setInterval(() => {
      st.lat[st.idx]++; st.totalLeft--;
      const l1 = document.getElementById("ut4-lat"), l2 = document.getElementById("ut4-left");
      if (l1) l1.textContent = "Q Latency: " + fmtTime(st.lat[st.idx]);
      if (l2) l2.textContent = "Total Left: " + fmtTime(st.totalLeft);
      if (st.totalLeft <= 0) finish(true);
    }, 1000);
    draw();
  };

  window.renderUnifiedTab4Lobby = function (el) {
    const target = el || document.getElementById("tab-content") || document.getElementById("main-workspace") || document.querySelector("main");
    if (!target) return;
    const tr = getActiveTrack();
    const hist = getHistory();
    const serial = `${CFG.code}-${tr.key}-${new Date().toISOString().slice(0,10).replace(/-/g,"")}-#0${hist.length + 1}`;
    const latest = hist[0];
    target.innerHTML = `
      <div class="space-y-4">
        <div class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-extrabold uppercase tracking-wide">${tr.badge} &bull; MODE-CORRELATED PROCTORED SIMULATION</span>
            <span class="text-xs font-mono text-slate-500">Next Serial ID: <strong class="text-slate-800">${serial}</strong></span>
          </div>
          <div>
            <h2 class="text-2xl font-black text-slate-900">${tr.title}</h2>
            <p class="text-xs text-slate-600 mt-1">${tr.sub}</p>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button type="button" onclick="window.switchTab && window.switchTab('tab5')" class="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold cursor-pointer">Sectional &amp; Sprint Mocks (Tab 5) &rarr;</button>
            <button type="button" onclick="window.startUnifiedTab4Mock()" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold shadow-md cursor-pointer">&#9654; Start Proctored Mock (${tr.qs} Qs &bull; ${tr.mins} Mins)</button>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-1">
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">QUESTION COUNT</div><div class="text-xl font-black text-slate-900 mt-1">${tr.qs} Questions</div></div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">PROCTORED CLOCK</div><div class="text-xl font-black text-amber-600 mt-1">${tr.mins}:00 Minutes (Paused)</div></div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">ACTIVE MODE TRACK</div><div class="text-lg font-black text-emerald-600 mt-1">${tr.badge}</div></div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10px] font-extrabold uppercase text-slate-500">LOGGED MOCKS (${CFG.code})</div><div class="text-xl font-black text-indigo-600 mt-1">${hist.length} Mock(s)</div></div>
          </div>
        </div>
        <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-[11px] font-extrabold uppercase text-emerald-800">${latest ? `PROCTORED MOCK SAVED &bull; ${latest.serialId}` : `NO ${CFG.code} PROCTORED MOCKS LOGGED YET`}</div>
            <div class="text-sm font-black text-slate-900 mt-0.5">${latest ? `Score Awarded: ${latest.score} / ${latest.maxMarks} (${latest.accuracy}% Accuracy &bull; ${latest.c}C / ${latest.w}W / ${latest.u}U)` : "Launch a full proctored simulation above to generate your A4 PDF Diagnostic Score Report."}</div>
          </div>
          <div class="flex items-center gap-2.5">
            ${latest ? `<button type="button" onclick="window.openUnifiedTab4Pdf(0)" class="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold cursor-pointer">&#128196; Marksheet &amp; Script (PDF)</button>` : ""}
            <button type="button" onclick="window.switchTab && window.switchTab('tab7')" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold cursor-pointer">Sync Tab 7 &rarr;</button>
          </div>
        </div>
      </div>`;
  };

  document.addEventListener("click", function (ev) {
    const btn = ev.target && ev.target.closest ? ev.target.closest("button") : null;
    if (!btn) return;
    const t = (btn.textContent || "").trim();
    if (/^4\.\s*Proctored/i.test(t) || btn.getAttribute("data-tab-btn") === "tab4") {
      setTimeout(() => window.renderUnifiedTab4Lobby(), 25);
    }
  }, true);
})();
