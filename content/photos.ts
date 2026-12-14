// Photography for the V2 collages. Shown in black and white (the editorial look), so the media
// team's new colour photos drop straight in: replace a file, keep the name, done.
//
// Today these are the five photos from the current rcnnorthamerica.com plus stills taken from
// RCN's own livestream footage (Marching Orders 2026, RCN Boston, RCN Orlando). The media lead is
// sending newer, sharper photos and video — see docs/04-open-items.md.

export type Photo = { src: string; alt: string; w: number; h: number };

const still = (n: string, alt: string): Photo => ({ src: `/images/stills/${n}.jpg`, alt, w: 1600, h: 900 });
const site = (n: string, alt: string, w = 819, h = 1024): Photo => ({ src: `/images/gatherings/${n}.jpg`, alt, w, h });

export const photos = {
  ballroom: still("01-hero", "A packed ballroom at Marching Orders 2026"),
  singer: still("02-hero", "A worship leader singing with the choir at Marching Orders 2026"),
  bostonPrayer: still("03-hero", "Young adults praying together at RCN Boston"),
  choir: still("04-hero", "The choir ministering at Marching Orders 2026"),
  worshipLeader: still("05-hero", "Worship leader with the choir at Marching Orders 2026"),
  hall: still("06-hero", "The congregation standing in worship at Marching Orders 2026"),
  bostonCrowd: still("07-boston", "The congregation at RCN Boston"),
  apostleBoston: still("08-boston", "Apostle Arome Osayi ministering at RCN Boston"),
  orlandoStage: still("09-orlando", "Worship team on stage at RCN Orlando"),
  orlandoLights: still("10-orlando", "Worship at RCN Orlando"),
  yahweh: still("12-conference", "The choir leading worship at Marching Orders 2026"),
  worship: still("13-worship", "Worship at Marching Orders 2026"),
  prayerMinistry: site("apostolic-prayer-ministry", "Prayer ministry at the Partners Conference"),
  listening: site("congregation-listening-moment", "The congregation listening to the Word"),
  worshipNight: site("congregation-worship-night", "Hands raised in worship at an RCN gathering", 964, 645),
  celebration: site("partners-conference-celebration", "Celebration at the Partners Conference"),
  stageTeam: site("worship-team-stage-ministry", "The worship team ministering"),
} satisfies Record<string, Photo>;
