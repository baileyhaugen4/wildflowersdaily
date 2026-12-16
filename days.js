// ---------------------------------------------------------------
// DAYS: one entry per day, in order. Entry 1 shows on START_DATE.
//   text  - KJV verse (trimmed where noted)
//   ref   - reference shown under the verse
//   bg    - file name inside the backgrounds/ folder (optional)
//   color - verse text color
//   panel - soft panel behind the text, so words stay readable
//   fade  - fallback gradient used when the bg file isn't there yet
// ---------------------------------------------------------------

const START_DATE = "2027-01-01"; // Day 1 (YYYY-MM-DD)

const DAYS = [
  {
    text: "Consider the lilies how they grow: they toil not, they spin not; and yet I say unto you, that Solomon in all his glory was not arrayed like one of these.",
    ref: "Luke 12:27",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 250, 252, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  {
    text: "The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
    ref: "Psalm 23:1-2",
    bg: "bg_02.jpg",
    color: "#2f4a3a",
    panel: "rgba(250, 255, 250, 0.82)",
    fade: ["#e3f1e4", "#cfe6d3"],
  },
  {
    text: "Casting all your care upon him; for he careth for you.",
    ref: "1 Peter 5:7",
    bg: "bg_03.jpg",
    color: "#41335a",
    panel: "rgba(252, 250, 255, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  {
    text: "It is of the LORD's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.",
    ref: "Lamentations 3:22-23",
    bg: "bg_04.jpg",
    color: "#5a4220",
    panel: "rgba(255, 252, 245, 0.82)",
    fade: ["#fdf0d5", "#f7e0b0"],
  },
  {
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.",
    ref: "Proverbs 3:5-6",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(248, 253, 255, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  {
    text: "Strength and honour are her clothing; and she shall rejoice in time to come.",
    ref: "Proverbs 31:25",
    bg: "bg_06.jpg",
    color: "#5a3340",
    panel: "rgba(255, 249, 250, 0.82)",
    fade: ["#fbe0e4", "#f3c9d2"],
  },
  {
    // trimmed: opening clause of the verse left out so it reads well on a card
    text: "And who knoweth whether thou art come to the kingdom for such a time as this?",
    ref: "Esther 4:14",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 250, 252, 0.82)",
    fade: ["#fde8ef", "#f0d3e6"],
  },
];
