const SUPABASE_URL = "https://wrxuzssnwqtojkrhjmji.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyeHV6c3Nud3F0b2prcmhqbWppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MDY2MDEsImV4cCI6MjExMjQ4MjYwMX0.Nma8WD5CR8nYXGqviZmkmQjkFhYI-9p_DzeREZW_WgU"
let uid = LS.get("uid", null);
if (!uid) {
  uid = "st_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  LS.set("uid", uid);
}

let mapInst = null, markersLayer = null, watchId = null, pollTimer = null;
let sharing = LS.get("share_loc", false);
let approxMode = LS.get("approx_loc", true);
let myPos = LS.get("my_pos", null);
let gpsStatus = sharing ? "Aguardando sinal GPS..." : "Compartilhamento desativado";
let stations = {};

const DEMO_STATIONS = {
  "demo_1": { cs: "PU2KBO", n: "Felipe", c: "Classe C", b: ["2 m", "70 cm"], lat: -23.3292, lng: -46.7248, ts: Date.now() - 45000, q: "Franco da Rocha, SP" },
  "demo_2": { cs: "PY2EXA", n: "Carlos", c: "Classe A", b: ["40 m", "20 m", "2 m"], lat: -23.5505, lng: -46.6333, ts: Date.now() - 180000, q: "São Paulo, SP" },
  "demo_3": { cs: "", n: "Mariana (Estudante)", c: "Em estudo", b: ["2 m"], lat: -22.9099, lng: -47.0626, ts: Date.now() - 420000, q: "Campinas, SP" }
};

function sbHeaders(extra = {}) {
  return {
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    ...extra
  };
}

function timeAgo(ts) {
  const s = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (s < 60) return `agora (${s}s)`;
  const m = Math.floor(s / 60);
  if (m < 60) return `há ${m} min`;
  const h = Math.floor(m / 60);
  return `há ${h}h`;
}

function applyPrivacy(lat, lng) {
  if (!approxMode) return { lat, lng };
  const seed = uid.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const dLat = ((seed % 17) - 8) * 0.0005;
  const dLng = (((seed * 7) % 17) - 8) * 0.0005;
  return { lat: +(lat + dLat).toFixed(4), lng: +(lng + dLng).toFixed(4) };
}

async function pushLocation(lat, lng) {
  const cad = LS.get("cad", {});
  const p = applyPrivacy(lat, lng);
  myPos = { lat: p.lat, lng: p.lng, ts: Date.now() };
  LS.set("my_pos", myPos);
  const payload = {
    id: uid,
    cs: cad.cs || "",
    n: cad.n || "Operador",
    c: cad.c || "Em estudo",
    q: cad.q || "",
    b: cad.b || [],
    lat: p.lat,
    lng: p.lng,
    ts: Date.now()
  };
  stations[uid] = payload;
  updateMapMarkers();
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      await fetch(`${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/stations`, {
        method: "POST",
        headers: sbHeaders({ "Prefer": "resolution=merge-duplicates" }),
        body: JSON.stringify(payload)
      });
    } catch (e) {}
  }
}

async function removeRemoteLocation() {
  delete stations[uid];
  updateMapMarkers();
  if (SUPABASE_URL && SUPABASE_KEY) {
    try {
      await fetch(`${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/stations?id=eq.${encodeURIComponent(uid)}`, {
        method: "DELETE",
        headers: sbHeaders()
      });
    } catch (e) {}
  }
}

async function fetchStations() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    stations = { ...DEMO_STATIONS };
    if (sharing && myPos) {
      const cad = LS.get("cad", {});
      stations[uid] = { cs: cad.cs || "", n: cad.n || "Você", c: cad.c || "Em estudo", q: cad.q || "", b: cad.b || [], lat: myPos.lat, lng: myPos.lng, ts: myPos.ts };
    }
    updateMapMarkers();
    return;
  }
  try {
    const cutoff = Date.now() - 2 * 3600 * 1000;
    const res = await fetch(`${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/stations?ts=gt.${cutoff}&select=*`, {
      headers: sbHeaders()
    });
    const list = (await res.json()) || [];
    const active = {};
    for (const s of list) {
      if (s && s.id && s.lat && s.lng) active[s.id] = s;
    }
    stations = active;
    updateMapMarkers();
  } catch (e) {}
}

function startWatchGPS() {
  if (!("geolocation" in navigator)) {
    gpsStatus = "Seu navegador não suporta GPS.";
    if (tab === "map") render();
    return;
  }
  if (watchId !== null) navigator.geolocation.clearWatch(watchId);
  gpsStatus = "Obtendo posição GPS...";
  watchId = navigator.geolocation.watchPosition(
    pos => {
      gpsStatus = `Ativo • precisão ~${Math.round(pos.coords.accuracy)} m`;
      pushLocation(pos.coords.latitude, pos.coords.longitude);
      const stEl = $("#gpsStat");
      if (stEl) stEl.textContent = gpsStatus;
    },
    err => {
      gpsStatus = err.code === 1 ? "Permissão de GPS negada no navegador." : "Não foi possível obter o GPS agora.";
      const stEl = $("#gpsStat");
      if (stEl) stEl.textContent = gpsStatus;
    },
    { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 }
  );
}

function stopWatchGPS() {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
  gpsStatus = "Compartilhamento desativado";
  removeRemoteLocation();
}

function toggleShare() {
  sharing = !sharing;
  LS.set("share_loc", sharing);
  if (sharing) startWatchGPS();
  else stopWatchGPS();
  render();
}

function toggleApprox() {
  approxMode = !approxMode;
  LS.set("approx_loc", approxMode);
  if (sharing && myPos) startWatchGPS();
  render();
}

function focusStation(id) {
  const s = stations[id];
  if (s && mapInst) {
    mapInst.setView([s.lat, s.lng], 14, { animate: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateMapMarkers() {
  if (!mapInst || !markersLayer) return;
  markersLayer.clearLayers();
  for (const [id, s] of Object.entries(stations)) {
    const isMe = id === uid;
    const label = esc(s.cs || s.n || "Estação");
    const icon = L.divIcon({
      className: "",
      html: `<div class="st-pin ${isMe ? "me" : ""}">${label}</div>`,
      iconSize: [80, 26],
      iconAnchor: [40, 13]
    });
    const bands = s.b && s.b.length ? s.b.join(", ") : "Bandas não informadas";
    const popup = `<b>${esc(s.cs || "Sem indicativo")}</b> — ${esc(s.n)}<br>
      <span style="color:#9fb2dd">${esc(s.c)} • ${esc(bands)}</span><br>
      <span style="color:#6fdcae;font-size:12px">Atualizado ${timeAgo(s.ts)}</span>`;
    L.marker([s.lat, s.lng], { icon }).addTo(markersLayer).bindPopup(popup);
  }
  const listEl = $("#stList");
  if (listEl) listEl.innerHTML = renderStationList();
}

function renderStationList() {
  const entries = Object.entries(stations).sort((a, b) => (b[1].ts || 0) - (a[1].ts || 0));
  if (!entries.length) return `<p class="mu sm" style="margin:0">Nenhuma estação transmitindo localização no momento.</p>`;
  return entries.map(([id, s]) => {
    const isMe = id === uid;
    const title = s.cs ? `${esc(s.cs)} · ${esc(s.n)}` : esc(s.n);
    return `<div class="st-item" onclick="focusStation('${esc(id)}')" style="cursor:pointer">
      <div>
        <div style="font-weight:600;color:${isMe ? "var(--ac)" : "var(--tx)"}">${title} ${isMe ? "(Você)" : ""}</div>
        <div class="mu sm">${esc(s.c)}${s.q ? ` • ${esc(s.q)}` : ""}</div>
      </div>
      <div class="mu sm" style="text-align:right;white-space:nowrap">${timeAgo(s.ts)}<br><span style="color:var(--ac)">Ver no mapa</span></div>
    </div>`;
  }).join("");
}

function vMap() {
  const online = Boolean(SUPABASE_URL && SUPABASE_KEY);
  return `<h1>Estações no Mapa</h1>
  <p class="mu">Veja operadores cadastrados ativos em tempo real e compartilhe sua posição.</p>
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <div>
        <span class="badge ${sharing ? "on" : "off"}">${sharing ? "● NO AR (GPS ATIVO)" : "○ OFFLINE"}</span>
        <p id="gpsStat" class="mu sm" style="margin:6px 0 0">${esc(gpsStatus)}</p>
      </div>
      <button class="btn ${sharing ? "alt" : "ok"}" onclick="toggleShare()">${sharing ? "Parar envio" : "Ativar meu GPS"}</button>
    </div>
    <label class="chip" style="margin-top:12px;cursor:pointer">
      <input type="checkbox" ${approxMode ? "checked" : ""} onchange="toggleApprox()">
      Posição aproximada (~400 m) para proteger seu endereço exato
    </label>
  </div>
  <div id="mapBox"></div>
  <div class="card">
    <h3>Estações ativas (${Object.keys(stations).length})</h3>
    <div id="stList">${renderStationList()}</div>
  </div>
  ${!online ? `<p class="mu sm">Modo demonstração local: cole a URL e a chave do Supabase em <code>mapa.js</code> para sincronizar vários usuários.</p>` : `<p class="mu sm">Atualização automática a cada 15 segundos.</p>`}`;
}

window.MapaApp = {
  init() {
    const box = $("#mapBox");
    if (!box || typeof L === "undefined") return;
    const center = myPos ? [myPos.lat, myPos.lng] : [-23.45, -46.68];
    mapInst = L.map(box, { zoomControl: true }).setView(center, myPos ? 12 : 9);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: "&copy; OpenStreetMap &copy; CARTO",
      maxZoom: 18
    }).addTo(mapInst);
    markersLayer = L.layerGroup().addTo(mapInst);
    fetchStations();
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(fetchStations, 15000);
  },
  destroy() {
    if (mapInst) {
      mapInst.remove();
      mapInst = null;
      markersLayer = null;
    }
  },
  onCadSaved() {
    if (sharing && myPos) pushLocation(myPos.lat, myPos.lng);
  },
  onCadDeleted() {
    stopWatchGPS();
    sharing = false;
    LS.set("share_loc", false);
  }
};

if (sharing) startWatchGPS();
