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

/**
 * V3: 49 more stills from RCN's own YouTube channels (RCN North America, Dallas, Houston, Atlanta,
 * Minnesota, Orlando): Marching Orders 2026, the North America Meet and Greet, the Apostle's
 * arrival in the USA, the Dallas Spiritual Capital Conference, Houston's Divine Visitation, the
 * Chadash Midwest Experience and Sunday services. Cropped so no channel logo, lyric or caption is
 * in frame. Re-create with scripts/harvest (README › Footage).
 */
export const more = {
  moPreacher: { src: "/images/stills/v3/mo-preacher.jpg", alt: "A minister preaching at Marching Orders 2026", w: 1600, h: 900 },
  moKeys: { src: "/images/stills/v3/mo-keys.jpg", alt: "Keys during worship at Marching Orders 2026", w: 1600, h: 900 },
  moChoirWide: { src: "/images/stills/v3/mo-choir-wide.jpg", alt: "The choir and congregation at Marching Orders 2026", w: 1600, h: 900 },
  moChoirLights: { src: "/images/stills/v3/mo-choir-lights.jpg", alt: "The choir ministering at Marching Orders 2026", w: 1600, h: 900 },
  moWindow: { src: "/images/stills/v3/mo-window.jpg", alt: "Preaching in the ballroom at Marching Orders 2026", w: 1600, h: 900 },
  moBallroomWide: { src: "/images/stills/v3/mo-ballroom-wide.jpg", alt: "The full ballroom at Marching Orders 2026", w: 1600, h: 900 },
  moSax: { src: "/images/stills/v3/mo-sax.jpg", alt: "Saxophone in the band at Marching Orders 2026", w: 1600, h: 900 },
  moCloseup: { src: "/images/stills/v3/mo-closeup.jpg", alt: "Preaching at Marching Orders 2026", w: 1600, h: 900 },
  moPraying: { src: "/images/stills/v3/mo-praying.jpg", alt: "A woman praying at Marching Orders 2026", w: 1600, h: 900 },
  moHands: { src: "/images/stills/v3/mo-hands.jpg", alt: "Hands raised in prayer at Marching Orders 2026", w: 1600, h: 900 },
  moBible: { src: "/images/stills/v3/mo-bible.jpg", alt: "A minister with an open Bible at Marching Orders 2026", w: 1600, h: 900 },
  moMinistry: { src: "/images/stills/v3/mo-ministry.jpg", alt: "Prayer ministry among the congregation at Marching Orders 2026", w: 1600, h: 900 },
  moStanding: { src: "/images/stills/v3/mo-standing.jpg", alt: "The congregation standing at Marching Orders 2026", w: 1600, h: 900 },
  moWorshipHall: { src: "/images/stills/v3/mo-worship-hall.jpg", alt: "Worship in the ballroom at Marching Orders 2026", w: 1600, h: 900 },
  moSingers: { src: "/images/stills/v3/mo-singers.jpg", alt: "Singers ministering at Marching Orders 2026", w: 1600, h: 900 },
  moDrums: { src: "/images/stills/v3/mo-drums.jpg", alt: "The drummer at Marching Orders 2026", w: 1600, h: 900 },
  moPointing: { src: "/images/stills/v3/mo-pointing.jpg", alt: "Preaching at Marching Orders 2026", w: 1600, h: 900 },
  moAmong: { src: "/images/stills/v3/mo-among.jpg", alt: "Ministers among the people at Marching Orders 2026", w: 1600, h: 900 },
  mgStage: { src: "/images/stills/v3/mg-stage.jpg", alt: "Apostle Arome Osayi at the RCN North America Meet and Greet", w: 1600, h: 900 },
  mgPreach: { src: "/images/stills/v3/mg-preach.jpg", alt: "Apostle Arome Osayi ministering at the RCN North America Meet and Greet", w: 1600, h: 900 },
  mgBand: { src: "/images/stills/v3/mg-band.jpg", alt: "Apostle Arome Osayi with the band at the RCN North America Meet and Greet", w: 1600, h: 900 },
  mgPrayer: { src: "/images/stills/v3/mg-prayer.jpg", alt: "Prayer ministry at the RCN North America Meet and Greet", w: 1600, h: 900 },
  arrWelcome: { src: "/images/stills/v3/arr-welcome.jpg", alt: "Apostle Arome Osayi and Rev. Dinna Osayi welcomed on arrival in the USA", w: 1600, h: 900 },
  arrHug: { src: "/images/stills/v3/arr-hug.jpg", alt: "A welcome hug at the airport as the Apostle arrives in the USA", w: 1600, h: 900 },
  arrFlags: { src: "/images/stills/v3/arr-flags.jpg", alt: "Apostle Arome Osayi and Rev. Dinna Osayi with flags and flowers on arrival in the USA", w: 1600, h: 900 },
  dalPrayer: { src: "/images/stills/v3/dal-prayer.jpg", alt: "Prayer at the RCN Dallas Spiritual Capital Conference", w: 1600, h: 900 },
  dalAltar: { src: "/images/stills/v3/dal-altar.jpg", alt: "Ministry at the altar, RCN Dallas Spiritual Capital Conference", w: 1600, h: 900 },
  dalHall: { src: "/images/stills/v3/dal-hall.jpg", alt: "The auditorium at the RCN Dallas Spiritual Capital Conference", w: 1600, h: 900 },
  dalPreach: { src: "/images/stills/v3/dal-preach.jpg", alt: "Preaching at the RCN Dallas Spiritual Capital Conference", w: 1600, h: 900 },
  atlWorship: { src: "/images/stills/v3/atl-worship.jpg", alt: "Worship at RCN Atlanta", w: 1024, h: 576 },
  atlHands: { src: "/images/stills/v3/atl-hands.jpg", alt: "Hands raised at RCN Atlanta", w: 1024, h: 576 },
  atlCongregation: { src: "/images/stills/v3/atl-congregation.jpg", alt: "The congregation at RCN Atlanta", w: 1024, h: 576 },
  atlWelcome: { src: "/images/stills/v3/atl-welcome.jpg", alt: "A warm welcome at RCN Atlanta", w: 1024, h: 576 },
  atlGuitar: { src: "/images/stills/v3/atl-guitar.jpg", alt: "The worship team at RCN Atlanta's 7 Hours Worship", w: 1600, h: 900 },
  houListen: { src: "/images/stills/v3/hou-listen.jpg", alt: "Listening to the Word at RCN Houston", w: 1520, h: 855 },
  houClap: { src: "/images/stills/v3/hou-clap.jpg", alt: "Worship at RCN Houston", w: 1520, h: 855 },
  houSinger: { src: "/images/stills/v3/hou-singer.jpg", alt: "A worship leader at RCN Houston", w: 1520, h: 855 },
  houCongregation: { src: "/images/stills/v3/hou-congregation.jpg", alt: "The congregation at RCN Houston", w: 1520, h: 855 },
  houSkyline: { src: "/images/stills/v3/hou-skyline.jpg", alt: "Houston, Texas, home of RCN Houston", w: 1520, h: 855 },
  houPraying: { src: "/images/stills/v3/hou-praying.jpg", alt: "Young people praying at RCN Houston", w: 1520, h: 855 },
  houLayingHands: { src: "/images/stills/v3/hou-laying-hands.jpg", alt: "Prayer ministry at RCN Houston", w: 1520, h: 855 },
  houChoir: { src: "/images/stills/v3/hou-choir.jpg", alt: "Singers in worship at RCN Houston", w: 1520, h: 855 },
  houCrowd: { src: "/images/stills/v3/hou-crowd.jpg", alt: "The congregation at RCN Houston", w: 1520, h: 855 },
  mnWorship: { src: "/images/stills/v3/mn-worship.jpg", alt: "Worship at RCN Minnesota", w: 1600, h: 900 },
  mnTeaching: { src: "/images/stills/v3/mn-teaching.jpg", alt: "Teaching the Word at RCN Minnesota", w: 1600, h: 900 },
  chadashWorship: { src: "/images/stills/v3/chadash-worship.jpg", alt: "The worship team at the Chadash Midwest Experience", w: 1480, h: 832 },
  chadashTeaching: { src: "/images/stills/v3/chadash-teaching.jpg", alt: "Apostle Arome Osayi teaching at the Chadash Midwest Experience", w: 1480, h: 832 },
  orlWorship: { src: "/images/stills/v3/orl-worship.jpg", alt: "Worship at RCN Orlando", w: 1404, h: 790 },
  orlStage: { src: "/images/stills/v3/orl-stage.jpg", alt: "The worship team at RCN Orlando", w: 1600, h: 900 },
} satisfies Record<string, Photo>;

/** The moving contact sheet on home: as many different rooms and faces as we have. */
export const filmStrip: Photo[] = [
  more.moWorshipHall,
  more.atlWelcome,
  more.moKeys,
  more.houListen,
  more.arrWelcome,
  more.moChoirLights,
  more.mnWorship,
  more.houChoir,
  more.moSax,
  more.dalHall,
  more.orlStage,
  more.moPraying,
  more.atlGuitar,
  more.mgPrayer,
  more.houSkyline,
  more.moSingers,
  more.chadashTeaching,
  more.atlHands,
  more.moDrums,
  more.houCongregation,
  more.arrHug,
  more.moBallroomWide,
  more.dalPrayer,
];

/** The gallery page until the media team publishes albums: our own footage, grouped by gathering.
    The first photo is double size, so 5, 9 or 13 photos make full rows. */
export const galleryGroups: { title: string; photos: Photo[] }[] = [
  {
    title: "Marching Orders 2026",
    photos: [
      more.moWorshipHall, more.moSax, more.moPraying, more.moChoirLights, more.moKeys, more.moMinistry, more.moSingers,
      more.moPreacher, more.moHands, more.moDrums, more.moBible, more.moChoirWide, more.moStanding,
    ],
  },
  { title: "Welcome to the USA", photos: [more.arrWelcome, more.arrHug, more.arrFlags, more.mgStage, more.mgPrayer] },
  { title: "Partners Conference", photos: [photos.prayerMinistry, photos.celebration, photos.listening, photos.worshipNight, photos.stageTeam] },
  { title: "Dallas & Houston", photos: [more.houChoir, more.dalPrayer, more.houListen, more.houPraying, more.dalHall, more.dalAltar, more.houClap, more.dalPreach, more.houCongregation] },
  { title: "Across the branches", photos: [photos.bostonPrayer, more.atlWelcome, more.orlStage, more.mnWorship, more.atlGuitar, more.atlHands, more.chadashWorship, more.atlCongregation, more.orlWorship] },
];
