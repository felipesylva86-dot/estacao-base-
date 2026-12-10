const SUPABASE_URL = "https://wrxuzssnwqtojkrhjmji.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyeHV6c3Nud3F0b2prcmhqbWppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5MDY2MDEsImV4cCI6MjExMjQ4MjYwMX0.Nma8WD5CR8nYXGqviZmkmQjkFhYI-9p_DzeREZW_WgU";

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
      const
