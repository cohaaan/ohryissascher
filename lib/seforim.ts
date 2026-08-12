export type Topic =
  | "Shabbos"
  | "Moadim"
  | "Shas"
  | "Tefillah"
  | "Avodah"
  | "Torah";

export type Kind = "Sefer" | "Kuntres";

export type Sefer = {
  slug: string;
  titleHe: string;
  titleEn: string;
  kind: Kind;
  topic: Topic;
  pages: number;
  year?: string;
  subtitle: string;
  blurb: string;
};

export const SEFORIM: Sefer[] = [
  {
    slug: "yoma-denishmasa",
    titleHe: "יומא דנשמתא",
    titleEn: "Yoma DeNishmasa",
    kind: "Sefer",
    topic: "Shabbos",
    pages: 848,
    year: "5784",
    subtitle: "On the kedushah of Shabbos Kodesh",
    blurb:
      "Maarachos and peninim on the loftiness of Shabbos, tefillos of Shabbos, and a kuntres of practical avodah — Sidura DeShabbos, Nesivei Shabbos, and hanhagos of Rabbeinu. Rav Elya Ber Wachtfogel wrote that Shabbos is the source of kedushas Yisrael; this sefer was written to raise a person’s whole relationship to the day.",
  },
  {
    slug: "mafteach-haberacha",
    titleHe: "מפתח הברכה",
    titleEn: "Mafteach HaBeracha",
    kind: "Sefer",
    topic: "Tefillah",
    pages: 288,
    year: "5784",
    subtitle: "One hundred berachos, in halachah and aggadah",
    blurb:
      "A wide treatment of me’ah berachos — stories, hanhagos, and likkutim from Rabbeinu — with a kuntres on Kiddush: whether one is yotzei by hearing, shomea ke’oneh, and the geder of an amen yesomah.",
  },
  {
    slug: "mili-desidra",
    titleHe: "מילי דסדרא על התורה",
    titleEn: "Milli DeSidra al HaTorah",
    kind: "Sefer",
    topic: "Torah",
    pages: 676,
    year: "5784",
    subtitle: "Maamarim and peninim on the parshiyos",
    blurb:
      "Essays, musar, and biurim following the order of the parshiyos, with a kuntres on Krias HaTorah — chiddushim on the reading and its berachah.",
  },
  {
    slug: "kli-hashabbos",
    titleHe: "כלי השבת",
    titleEn: "Kli HaShabbos",
    kind: "Sefer",
    topic: "Shabbos",
    pages: 551,
    year: "5775",
    subtitle: "Bitul kli meiheichano, and muktzeh",
    blurb:
      "A full lomdishe treatment of bitul kli meiheichano, with a practical kitzur and examples, and a kuntres Milli DeMuktzeh.",
  },
  {
    slug: "mili-defischa",
    titleHe: "מילי דפסחא",
    titleEn: "Milli DePischa",
    kind: "Sefer",
    topic: "Moadim",
    pages: 452,
    year: "5772",
    subtitle: "Haggadah, Pesach, Kiddush, and Hallel",
    blurb:
      "On the Haggadah and the inyanim of Pesach, together with Kiddush and Hallel — an early, wide sefer from Lakewood, 5772.",
  },
  {
    slug: "yoma-detaanisa",
    titleHe: "יומא דתעניתא",
    titleEn: "Yoma DeTaanisa",
    kind: "Sefer",
    topic: "Shas",
    pages: 96,
    year: "5772",
    subtitle: "Rambam, Hilchos Taanis",
    blurb:
      "Chiddushim and biurim on the Rambam’s laws of fasting. Rav Yisrael Tzvi Newman, Rosh Yeshiva of BMG, wrote that the mechaber lays out the sugya with clarity and depth until light falls on the whole makom.",
  },
  {
    slug: "yekara-deshabbasa",
    titleHe: "יקרא דשבתא",
    titleEn: "Yekara DeShabbosa",
    kind: "Sefer",
    topic: "Shabbos",
    pages: 151,
    year: "5779",
    subtitle: "Kavod and oneg Shabbos",
    blurb:
      "Ner Shabbos, Kiddush and Havdalah, seudos Shabbos, and lechem mishneh — the practical honor of the day.",
  },
  {
    slug: "megilasa-detaanisa",
    titleHe: "מגילתא דתעניתא",
    titleEn: "Megilasa DeTaanisa",
    kind: "Sefer",
    topic: "Moadim",
    pages: 105,
    year: "5774",
    subtitle: "Megillas Taanis, Chanukah, and Purim",
    blurb:
      "Chiddushim on Megillas Taanis and the days of Chanukah and Purim, with Kuntres Chedvasa DeChanukah on simchah and seudah on Chanukah.",
  },
  {
    slug: "mili-divrachos",
    titleHe: "מילי דברכות",
    titleEn: "Milli DeVrachos",
    kind: "Sefer",
    topic: "Shas",
    pages: 457,
    year: "5778",
    subtitle: "Perek Keitzad Mevarchin",
    blurb:
      "Chiddushim and biurim at the opening of Berachos, perek Keitzad Mevarchin — named for the Gemara’s words, ‘if a person wants to become a chassid, let him fulfill milli devrachos.’",
  },
  {
    slug: "mili-diyevamin",
    titleHe: "מילי דיבמין",
    titleEn: "Milli DiYevamin",
    kind: "Sefer",
    topic: "Shas",
    pages: 174,
    year: "5771",
    subtitle: "The first three perakim of Yevamos",
    blurb:
      "A masterful lomdishe sefer on the opening chapters of Yevamos. The Chayeinu hesped records that he completed it over a bein hazmanim in the beis medrash, living on little more than a loaf of bread so he could stay inside the sugya.",
  },
  {
    slug: "mili-denechamta",
    titleHe: "מילי דנחמתא",
    titleEn: "Milli DeNechamta",
    kind: "Sefer",
    topic: "Moadim",
    pages: 103,
    year: "5773",
    subtitle: "Bein HaMetzarim and aveilus",
    blurb:
      "Chiddushim on the Three Weeks and the halachos and hashkafah of mourning — written to bring light into the makom of nechamah.",
  },
  {
    slug: "mili-defurya",
    titleHe: "מילי דפוריא",
    titleEn: "Milli DeFurya",
    kind: "Sefer",
    topic: "Moadim",
    pages: 112,
    year: "5773",
    subtitle: "Purim and the Four Parshiyos",
    blurb:
      "Halachah and aggadah on Purim and the Arba Parshiyos, arranged as Shemattesa DeFurya and Aggadeta DeFurya.",
  },
  {
    slug: "mili-dekeriah",
    titleHe: "מילי דקריאה",
    titleEn: "Milli DeKeriah",
    kind: "Sefer",
    topic: "Torah",
    pages: 91,
    year: "5773",
    subtitle: "Krias HaTorah and its berachah",
    blurb:
      "Chiddushim and biurim on the reading of the Torah — the first volume of a lifelong occupancy with krias haTorah.",
  },
  {
    slug: "mili-deshegagos",
    titleHe: "מילי דשגגות",
    titleEn: "Milli DeShegagos",
    kind: "Sefer",
    topic: "Shas",
    pages: 133,
    year: "5775",
    subtitle: "Shemattesa of shogeg, Shabbos and Kerisus",
    blurb:
      "A lomdishe sefer on shogeg — inadvertent transgression — in Shabbos and Kerisus.",
  },
  {
    slug: "maayan-birchosav",
    titleHe: "מעין ברכותיו",
    titleEn: "Maayan Birchosav",
    kind: "Sefer",
    topic: "Tefillah",
    pages: 124,
    year: "5773",
    subtitle: "Hazkaras me’ein hameora",
    blurb:
      "On mentioning the character of the day in tefillah. Rav Aryeh Malkiel Kotler wrote that from a person’s berachos one sees if he is a talmid chacham, and that this sefer gathers the sugya from every side.",
  },
  {
    slug: "az-yeranenu",
    titleHe: "אז ירננו",
    titleEn: "Az Yeranenu",
    kind: "Kuntres",
    topic: "Moadim",
    pages: 79,
    year: "5778",
    subtitle: "Sukkos, netilas lulav, and simchas Yom Tov",
    blurb:
      "Inyanim of Chag HaSukkos in halachah and aggadah, netilas lulav and naanuim, with a kuntres on simchas Yom Tov. Written in Lakewood, Yereach HaEisanim 5778.",
  },
  {
    slug: "bonei-olam",
    titleHe: "בוני עולם",
    titleEn: "Bonei Olam",
    kind: "Kuntres",
    topic: "Avodah",
    pages: 34,
    year: "5783",
    subtitle: "Darchei avodah for a ben aliyah",
    blurb:
      "A short, much-sought kuntres on living with the dignity of a kollel yungerman and the Torah he carries — ‘to live with the feeling of the romemus of avreichim and their Torah.’ Erev Shavuos 5783.",
  },
  {
    slug: "chavuras-hapesach",
    titleHe: "חבורת הפסח",
    titleEn: "Chavuras HaPesach",
    kind: "Kuntres",
    topic: "Shas",
    pages: 73,
    year: "5781",
    subtitle: "Perek Arvei Pesachim",
    blurb:
      "A collection of chaburos on the last perek of Pesachim, written for the inner circle of the beis medrash. Lakewood, 5781.",
  },
  {
    slug: "mili-debris",
    titleHe: "מילי דברית",
    titleEn: "Milli DeBris",
    kind: "Kuntres",
    topic: "Avodah",
    pages: 178,
    year: "5784",
    subtitle: "Bris milah and midas hayesod",
    blurb:
      "Bris milah in halachah and aggadah, with Seder HaBris and biurim. Second edition, Shovavim 5784.",
  },
  {
    slug: "mili-demitav",
    titleHe: "מילי דמיטב",
    titleEn: "Milli DeMeitav",
    kind: "Kuntres",
    topic: "Shas",
    pages: 49,
    year: "5780",
    subtitle: "Sugya of meitav, Bava Kamma 6–9",
    blurb:
      "Chiddushim on the sugya of meitav — the quality of land used for payment — in the opening pages of Bava Kamma.",
  },
  {
    slug: "mili-defurya-2",
    titleHe: "מילי דפוריא חלק ב",
    titleEn: "Milli DeFurya, vol. II",
    kind: "Kuntres",
    topic: "Moadim",
    pages: 73,
    year: "5779",
    subtitle: "Purim and the Four Parshiyos in aggadah",
    blurb:
      "A later kuntres of aggadah on Purim and the Arba Parshiyos, Adar 5779.",
  },
  {
    slug: "im-nivra",
    titleHe: "עם נברא",
    titleEn: "Im Nivra",
    kind: "Kuntres",
    topic: "Moadim",
    pages: 140,
    year: "5780",
    subtitle: "Yereach HaEisanim in aggadah",
    blurb:
      "Elul, Rosh Hashanah, Yom Kippur, Sukkos, and Shemini Atzeres — the month of the mighty, in aggadah. Lakewood, Rosh Shata 5780.",
  },
  {
    slug: "seirei-yom-hakippurim",
    titleHe: "שעירי יום הכיפורים",
    titleEn: "Se’irei Yom HaKippurim",
    kind: "Kuntres",
    topic: "Shas",
    pages: 68,
    year: "5781",
    subtitle: "Perek Shnei Se’irim, Yoma",
    blurb:
      "Chiddushim on Maseches Yoma, the chapter of the two goats of Yom Kippur.",
  },
  {
    slug: "tefillas-chana",
    titleHe: "תפלת חנה",
    titleEn: "Tefillas Chanah",
    kind: "Kuntres",
    topic: "Tefillah",
    pages: 58,
    year: "5777",
    subtitle: "Notes on the seder of tefillah",
    blurb:
      "He’aros and ha’aros following the order of the daily tefillah. Lakewood, 5777.",
  },
];

export const TOPICS: Topic[] = [
  "Shabbos",
  "Moadim",
  "Shas",
  "Tefillah",
  "Avodah",
  "Torah",
];

export function getSefer(slug: string) {
  return SEFORIM.find((s) => s.slug === slug);
}

export const MACHON = {
  nameHe: "מכון אור יששכר",
  nameEn: "Machon Ohr Yissachar",
  email: "MachonOhrYissacher@gmail.com",
  phones: ["055.331.1018", "347.559.0715", "732.773.6025"],
  jerusalem: "43 Maagalei HaRim Levin, Jerusalem",
  lakewood: "40 Sanz Town Rd, Lakewood NJ 08701",
  family: "Weisberg family — 9 Cambridge Drive, Jackson NJ 08527 · 732.534.2567",
};
