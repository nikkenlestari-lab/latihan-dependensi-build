# Keputusan Dependensi: chalk (libX)
- Konteks: Service A memerlukan chalk 4.x, Service B memerlukan chalk 5.x (breaking change: ESM-only).
- Keputusan: isolasi per container (Dockerfile dan lockfile terpisah).
- Alternatif ditolak: workspaces (risiko hoisting), overrides (memaksa satu versi).
- Konsekuensi: dua image; migrasi Service A ke chalk 5 dijadwalkan terpisah.
