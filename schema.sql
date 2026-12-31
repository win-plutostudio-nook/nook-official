-- One row per version, platform and UTC day. The page shows only SUM(count).
CREATE TABLE IF NOT EXISTS downloads (
  version TEXT NOT NULL,
  platform TEXT NOT NULL,
  day TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (version, platform, day)
);
