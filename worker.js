const BASE = "https://pub-8f47e5d0653344a7b4bb5543ffe27be3.r2.dev/";
const TRACKS = [
  { id: "1", title: "AHH YEA", artist: "Playboi Carti", album: "",
    file: "AHH YEA - Playboi Carti.flac" },
  { id: "2", title: "Flower In A Hurricane", artist: "ARTIST", album: "",
    file: "FULL FILENAME HERE.flac" },
  { id: "3", title: "RHYNO", artist: "ARTIST", album: "",
    file: "RHYNO.flac" },
];
const json = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s, headers: { "content-type": "application/json" }
});
export default { fetch(req) {
  const u = new URL(req.url), p = u.pathname;
  if (p === "/manifest.json")
    return json({ id: "my.hires", name: "My Hi-Res", version: "1.0.0",
                  resources: ["search", "stream"] });
  if (p === "/search") {
    const w = (u.searchParams.get("q") || "").toLowerCase().split(/\s+/);
    return json({ tracks: TRACKS
      .filter(t => w.every(x => `${t.title} ${t.artist}`.toLowerCase().includes(x)))
      .map(t => ({ id: t.id, title: t.title, artist: t.artist, album: t.album,
        format: "flac", audioQuality: "LOSSLESS", audioModes: ["STEREO"] })) });
  }
  if (p.startsWith("/stream/")) {
    const t = TRACKS.find(x => x.id === decodeURIComponent(p.slice(8)));
    if (!t) return json({ error: "not found" }, 404);
    return json({ url: BASE + encodeURIComponent(t.file), format: "flac",
      quality: "Lossless FLAC", encrypted: false, audioModes: ["STEREO"] });
  }
  return json({ error: "not found" }, 404);
}};
