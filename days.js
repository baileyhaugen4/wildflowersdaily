// ---------------------------------------------------------------
// DAYS: one entry per day, in order. Entry 1 shows on START_DATE.
//   text  - KJV verse, exact wording and capitalization
//   ref   - reference; a/b after the verse number = part of the verse
//   bg    - file name inside the backgrounds/ folder
//   color - verse text color
//   panel - soft panel behind the text, so words stay readable
//   fade  - fallback colors if the background image fails to load
//   frame - "gold" (holidays) or "pink" (birthday); leave out for normal days
//   label - small heading above the verse; leave out for "Wildflowers Daily"
// To change a day: find its "// Day N" line and edit that entry.
// ---------------------------------------------------------------

const START_DATE = "2027-01-01"; // Day 1 (YYYY-MM-DD)

const DAYS = [
  // Day 1 - Fri Jan 1
  {
    text: "He shall not be afraid of evil tidings: his heart is fixed, trusting in the LORD.",
    ref: "Psalm 112:7",
    marked: "He shall not be afraid of ~~evil tidings~~: ==his heart is fixed, trusting in the LORD==.",
    label: "Happy New Year",
    frame: "gold",
    bg: "bg_newyears.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 2 - Sat Jan 2
  {
    voice: "voice/christmas.m4a",
    frame: "gold",
    label: "Merry Christmas",
    text: "When they saw the star, they rejoiced with exceeding great joy.",
    ref: "Matthew 2:10",
    marked: "When they saw ((the star)), ==they rejoiced with exceeding great joy==.",
    bg: "bg_christmas.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 3 - Sun Jan 3
  {
    text: "Consider the lilies how they grow: they toil not, they spin not; and yet I say unto you, that Solomon in all his glory was not arrayed like one of these.",
    ref: "Luke 12:27",
    marked: "((Consider)) the lilies how they grow: they toil not, they spin not; and yet I say unto you, that ==Solomon in all his glory was not arrayed like one of these==.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 4 - Mon Jan 4
  {
    text: "It is of the LORD’s mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.",
    ref: "Lamentations 3:22-23",
    marked: "It is of the LORD’s mercies that we are not ~~consumed~~, because ++his compassions fail not++. They are ==new every morning==: great is thy ((faithfulness)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 5 - Tue Jan 5
  {
    text: "Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.",
    ref: "Proverbs 3:5-6",
    marked: "[[Trust in the LORD with all thine heart]]; and ~~lean not unto thine own understanding~~. In all thy ways acknowledge him, and ==he shall direct thy paths==.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 6 - Wed Jan 6
  {
    text: "Strength and honour are her clothing; and she shall rejoice in time to come.",
    ref: "Proverbs 31:25",
    marked: "((Strength)) and ((honour)) are her clothing; and ==she shall rejoice in time to come==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 7 - Thu Jan 7
  {
    text: "and who knoweth whether thou art come to the kingdom for such a time as this?",
    ref: "Esther 4:14b",
    marked: "and who knoweth whether thou art come to the kingdom ++for such a time as this++?",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 8 - Fri Jan 8
  {
    text: "Behold, I will do a new thing; now it shall spring forth; shall ye not know it? I will even make a way in the wilderness, and rivers in the desert.",
    ref: "Isaiah 43:19",
    marked: "Behold, ==I will do a new thing==; now it shall spring forth; shall ye not know it? __I will even make a way in the wilderness, and rivers in the desert__.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 9 - Sat Jan 9
  {
    text: "Cause me to hear thy lovingkindness in the morning; for in thee do I trust: cause me to know the way wherein I should walk; for I lift up my soul unto thee.",
    ref: "Psalm 143:8",
    marked: "__Cause me to hear thy lovingkindness in the morning__; for in thee do I ((trust)): cause me to know the way wherein I should walk; for I lift up my soul unto thee.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 10 - Sun Jan 10
  {
    text: "God is in the midst of her; she shall not be moved: God shall help her, and that right early.",
    ref: "Psalm 46:5",
    marked: "God is in the midst of her; ==she shall not be moved==: __God shall help her__, and that right early.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 11 - Mon Jan 11
  {
    text: "Being confident of this very thing, that he which hath begun a good work in you will perform it until the day of Jesus Christ.",
    ref: "Philippians 1:6",
    marked: "Being ((confident)) of this very thing, that ==he which hath begun a good work in you will perform it== until the day of Jesus Christ.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 12 - Tue Jan 12
  {
    text: "Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
    ref: "Joshua 1:9",
    marked: "Have not I commanded thee? [[Be strong and of a good courage]]; ~~be not afraid, neither be thou dismayed~~: for ==the LORD thy God is with thee whithersoever thou goest==.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 13 - Wed Jan 13
  {
    text: "This is the day which the LORD hath made; we will rejoice and be glad in it.",
    ref: "Psalm 118:24",
    marked: "++This is the day which the LORD hath made++; __we will rejoice and be glad in it__.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 14 - Thu Jan 14
  {
    text: "But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.",
    ref: "Isaiah 40:31",
    marked: "But they that ((wait)) upon the LORD ==shall renew their strength==; they shall mount up with wings as eagles; <<they shall run, and not be weary; and they shall walk, and not faint>>.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 15 - Fri Jan 15
  {
    text: "But seek ye first the kingdom of God, and his righteousness; and all these things shall be added unto you.",
    ref: "Matthew 6:33",
    marked: "But [[seek ye first the kingdom of God]], and his righteousness; and ==all these things shall be added unto you==.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 16 - Sat Jan 16
  {
    text: "Delight thyself also in the LORD; and he shall give thee the desires of thine heart.",
    ref: "Psalm 37:4",
    marked: "[[Delight thyself also in the LORD]]; and ==he shall give thee the desires of thine heart==.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 17 - Sun Jan 17
  {
    text: "Be strong and of a good courage, fear not, nor be afraid of them: for the LORD thy God, he it is that doth go with thee; he will not fail thee, nor forsake thee.",
    ref: "Deuteronomy 31:6",
    marked: "[[Be strong and of a good courage]], ~~fear not, nor be afraid of them~~: for the LORD thy God, he it is that doth go with thee; ==he will not fail thee, nor forsake thee==.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 18 - Mon Jan 18
  {
    text: "I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the LORD, which made heaven and earth.",
    ref: "Psalm 121:1-2",
    marked: "__I will lift up mine eyes unto the hills__, from whence cometh my help. ==My help cometh from the LORD==, which made heaven and earth.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 19 - Tue Jan 19
  {
    text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
    ref: "Isaiah 41:10",
    marked: "~~Fear thou not~~; for ==I am with thee==: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, ++I will uphold thee with the right hand of my righteousness++.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 20 - Wed Jan 20
  {
    text: "Thy word is a lamp unto my feet, and a light unto my path.",
    ref: "Psalm 119:105",
    marked: "==Thy word is a lamp unto my feet==, and a ((light)) unto my path.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 21 - Thu Jan 21
  {
    text: "Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.",
    ref: "Romans 15:13",
    marked: "Now the ((God of hope)) __fill you with all joy and peace in believing__, ==that ye may abound in hope==, through the power of the Holy Ghost.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 22 - Fri Jan 22
  {
    text: "The LORD thy God in the midst of thee is mighty; he will save, he will rejoice over thee with joy; he will rest in his love, he will joy over thee with singing.",
    ref: "Zephaniah 3:17",
    marked: "The LORD thy God in the midst of thee is ((mighty)); he will save, ==he will rejoice over thee with joy==; he will rest in his love, ++he will joy over thee with singing++.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 23 - Sat Jan 23
  {
    text: "O satisfy us early with thy mercy; that we may rejoice and be glad all our days.",
    ref: "Psalm 90:14",
    marked: "__O satisfy us early with thy mercy__; that we may ==rejoice and be glad all our days==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 24 - Sun Jan 24
  {
    text: "For, lo, the winter is past, the rain is over and gone; The flowers appear on the earth; the time of the singing of birds is come.",
    ref: "Song of Solomon 2:11-12a",
    marked: "For, lo, ==the winter is past==, the rain is over and gone; ((The flowers)) appear on the earth; the time of the singing of birds is come.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 25 - Mon Jan 25
  {
    text: "O taste and see that the LORD is good: blessed is the man that trusteth in him.",
    ref: "Psalm 34:8",
    marked: "[[O taste and see that the LORD is good]]: ==blessed is the man that trusteth in him==.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 26 - Tue Jan 26
  {
    text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.",
    ref: "Philippians 4:6-7",
    marked: "~~Be careful for nothing~~; but in every thing by ((prayer)) and supplication with thanksgiving [[let your requests be made known unto God]]. And ==the peace of God, which passeth all understanding, shall keep your hearts and minds== through Christ Jesus.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 27 - Wed Jan 27
  {
    text: "The LORD is my light and my salvation; whom shall I fear? the LORD is the strength of my life; of whom shall I be afraid?",
    ref: "Psalm 27:1",
    marked: "==The LORD is my light and my salvation==; ~~whom shall I fear~~? __the LORD is the strength of my life__; of whom shall I be afraid?",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 28 - Thu Jan 28
  {
    text: "Commit thy works unto the LORD, and thy thoughts shall be established.",
    ref: "Proverbs 16:3",
    marked: "[[Commit thy works unto the LORD]], and ==thy thoughts shall be established==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 29 - Fri Jan 29
  {
    text: "weeping may endure for a night, but joy cometh in the morning.",
    ref: "Psalm 30:5b",
    marked: "~~weeping may endure for a night~~, but ==joy cometh in the morning==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 30 - Sat Jan 30
  {
    text: "Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.",
    ref: "Psalm 16:11",
    marked: "Thou wilt shew me the ((path of life)): ==in thy presence is fulness of joy==; at thy right hand there are pleasures for evermore.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 31 - Sun Jan 31
  {
    text: "The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace.",
    ref: "Numbers 6:24-26",
    marked: "<<The LORD bless thee, and keep thee>>: The LORD make his ((face)) shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and ==give thee peace==.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 32 - Mon Feb 1
  {
    voice: "voice/february.m4a",
    text: "We love him, because he first loved us.",
    ref: "1 John 4:19",
    marked: "We love him, because ++he first loved us++.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 33 - Tue Feb 2
  {
    text: "The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love: therefore with lovingkindness have I drawn thee.",
    ref: "Jeremiah 31:3",
    marked: "The LORD hath appeared of old unto me, saying, Yea, ==I have loved thee with an everlasting love==: therefore with ((lovingkindness)) have I drawn thee.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 34 - Wed Feb 3
  {
    text: "For thy mercy is great above the heavens: and thy truth reacheth unto the clouds.",
    ref: "Psalm 108:4",
    marked: "For ==thy mercy is great above the heavens==: and thy ((truth)) reacheth unto the clouds.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 35 - Thu Feb 4
  {
    text: "How excellent is thy lovingkindness, O God! therefore the children of men put their trust under the shadow of thy wings.",
    ref: "Psalm 36:7",
    marked: "How excellent is thy ((lovingkindness)), O God! therefore the children of men ==put their trust under the shadow of thy wings==.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 36 - Fri Feb 5
  {
    text: "Many waters cannot quench love, neither can the floods drown it.",
    ref: "Song of Solomon 8:7a",
    marked: "==Many waters cannot quench love==, neither can the floods drown it.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 37 - Sat Feb 6
  {
    text: "And now abideth faith, hope, charity, these three; but the greatest of these is charity.",
    ref: "1 Corinthians 13:13",
    marked: "And now abideth <<faith, hope, charity>>, these three; but ++the greatest of these is charity++.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 38 - Sun Feb 7
  {
    text: "Behold, what manner of love the Father hath bestowed upon us, that we should be called the sons of God.",
    ref: "1 John 3:1a",
    marked: "Behold, ==what manner of love the Father hath bestowed upon us==, that we should be called the ((sons of God)).",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 39 - Mon Feb 8
  {
    text: "For as the heaven is high above the earth, so great is his mercy toward them that fear him.",
    ref: "Psalm 103:11",
    marked: "For as the heaven is high above the earth, ==so great is his mercy toward them that fear him==.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 40 - Tue Feb 9
  {
    text: "Because thy lovingkindness is better than life, my lips shall praise thee.",
    ref: "Psalm 63:3",
    marked: "Because ==thy lovingkindness is better than life==, __my lips shall praise thee__.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 41 - Wed Feb 10
  {
    text: "And to know the love of Christ, which passeth knowledge, that ye might be filled with all the fulness of God.",
    ref: "Ephesians 3:19",
    marked: "And to know the ((love of Christ)), which passeth knowledge, ==that ye might be filled with all the fulness of God==.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 42 - Thu Feb 11
  {
    text: "For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.",
    ref: "John 3:16",
    marked: "++For God so loved the world++, that he gave his only begotten Son, that ((whosoever)) believeth in him ==should not perish, but have everlasting life=={*}.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 43 - Fri Feb 12
  {
    text: "This is my commandment, That ye love one another, as I have loved you.",
    ref: "John 15:12",
    marked: "This is my commandment, That ye [[love one another]], ==as I have loved you==.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 44 - Sat Feb 13
  {
    text: "And above all these things put on charity, which is the bond of perfectness.",
    ref: "Colossians 3:14",
    marked: "And above all these things [[put on charity]], which is the ((bond of perfectness)).",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 45 - Sun Feb 14
  {
    text: "Beloved, let us love one another: for love is of God; and every one that loveth is born of God, and knoweth God.",
    ref: "1 John 4:7",
    marked: "Beloved, [[let us love one another]]: for ++love is of God++; and every one that loveth is born of God, and knoweth God.",
    bg: "bg_valentines.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 46 - Mon Feb 15
  {
    text: "And we have known and believed the love that God hath to us. God is love; and he that dwelleth in love dwelleth in God, and God in him.",
    ref: "1 John 4:16",
    marked: "And __we have known and believed the love that God hath to us__. ++God is love++; and he that dwelleth in love dwelleth in God, and God in him.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 47 - Tue Feb 16
  {
    text: "But thou, O Lord, art a God full of compassion, and gracious, longsuffering, and plenteous in mercy and truth.",
    ref: "Psalm 86:15",
    marked: "But thou, O Lord, art a God full of ((compassion)), and gracious, longsuffering, and ==plenteous in mercy and truth==.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 48 - Wed Feb 17
  {
    text: "The LORD is gracious, and full of compassion; slow to anger, and of great mercy.",
    ref: "Psalm 145:8",
    marked: "__The LORD is gracious, and full of compassion__; ((slow to anger)), and of great mercy.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 49 - Thu Feb 18
  {
    text: "O give thanks unto the LORD; for he is good: for his mercy endureth for ever.",
    ref: "Psalm 136:1",
    marked: "[[O give thanks unto the LORD]]; for he is good: for ==his mercy endureth for ever==.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 50 - Fri Feb 19
  {
    text: "A friend loveth at all times, and a brother is born for adversity.",
    ref: "Proverbs 17:17",
    marked: "++A friend loveth at all times++, and a brother is born for adversity.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 51 - Sat Feb 20
  {
    text: "A man that hath friends must shew himself friendly: and there is a friend that sticketh closer than a brother.",
    ref: "Proverbs 18:24",
    marked: "A man that hath friends must shew himself friendly: and ==there is a friend that sticketh closer than a brother==.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 52 - Sun Feb 21
  {
    text: "And if one prevail against him, two shall withstand him; and a threefold cord is not quickly broken.",
    ref: "Ecclesiastes 4:12",
    marked: "And if one prevail against him, two shall withstand him; and ++a threefold cord is not quickly broken++.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 53 - Mon Feb 22
  {
    text: "for whither thou goest, I will go; and where thou lodgest, I will lodge: thy people shall be my people, and thy God my God.",
    ref: "Ruth 1:16b",
    marked: "for <<whither thou goest, I will go>>; and where thou lodgest, I will lodge: thy people shall be my people, and ==thy God my God==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 54 - Tue Feb 23
  {
    text: "Who can find a virtuous woman? for her price is far above rubies.",
    ref: "Proverbs 31:10",
    marked: "Who can find a ((virtuous woman))? for ==her price is far above rubies==.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 55 - Wed Feb 24
  {
    text: "She openeth her mouth with wisdom; and in her tongue is the law of kindness.",
    ref: "Proverbs 31:26",
    marked: "__She openeth her mouth with wisdom__; and in her tongue is the law of ((kindness)).",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 56 - Thu Feb 25
  {
    text: "Every wise woman buildeth her house: but the foolish plucketh it down with her hands.",
    ref: "Proverbs 14:1",
    marked: "==Every wise woman buildeth her house==: but ~~the foolish plucketh it down with her hands~~.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 57 - Fri Feb 26
  {
    text: "Favour is deceitful, and beauty is vain: but a woman that feareth the LORD, she shall be praised.",
    ref: "Proverbs 31:30",
    marked: "~~Favour is deceitful, and beauty is vain~~: but ==a woman that feareth the LORD, she shall be praised==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 58 - Sat Feb 27
  {
    text: "Lo, children are an heritage of the LORD: and the fruit of the womb is his reward.",
    ref: "Psalm 127:3",
    marked: "Lo, ==children are an heritage of the LORD==: and the fruit of the womb is his reward.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 59 - Sun Feb 28
  {
    text: "Beloved, I wish above all things that thou mayest prosper and be in health, even as thy soul prospereth.",
    ref: "3 John 1:2",
    marked: "Beloved, I wish above all things that thou mayest ==prosper and be in health==, even as thy ((soul)) prospereth.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 60 - Mon Mar 1
  {
    voice: "voice/march.m4a",
    text: "Create in me a clean heart, O God; and renew a right spirit within me.",
    ref: "Psalm 51:10",
    marked: "[[Create in me a clean heart, O God]]; and ((renew)) a right spirit within me.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 61 - Tue Mar 2
  {
    text: "For ye shall go out with joy, and be led forth with peace: the mountains and the hills shall break forth before you into singing, and all the trees of the field shall clap their hands.",
    ref: "Isaiah 55:12",
    marked: "For ==ye shall go out with joy, and be led forth with peace==: the mountains and the hills shall break forth before you into singing, and __all the trees of the field shall clap their hands__.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 62 - Wed Mar 3
  {
    text: "The wilderness and the solitary place shall be glad for them; and the desert shall rejoice, and blossom as the rose.",
    ref: "Isaiah 35:1",
    marked: "The wilderness and the solitary place shall be glad for them; and the ((desert)) shall rejoice, and ==blossom as the rose==.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 63 - Thu Mar 4
  {
    text: "For which cause we faint not; but though our outward man perish, yet the inward man is renewed day by day.",
    ref: "2 Corinthians 4:16",
    marked: "For which cause ~~we faint not~~; but though our outward man perish, yet ==the inward man is renewed day by day==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 64 - Fri Mar 5
  {
    text: "And be not conformed to this world: but be ye transformed by the renewing of your mind, that ye may prove what is that good, and acceptable, and perfect, will of God.",
    ref: "Romans 12:2",
    marked: "And ~~be not conformed to this world~~: but [[be ye transformed by the renewing of your mind]], that ye may prove what is that good, and acceptable, and perfect, ((will of God)).",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 65 - Sat Mar 6
  {
    text: "Thou sendest forth thy spirit, they are created: and thou renewest the face of the earth.",
    ref: "Psalm 104:30",
    marked: "Thou sendest forth thy spirit, they are created: and ==thou renewest the face of the earth==.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 66 - Sun Mar 7
  {
    text: "I will be as the dew unto Israel: he shall grow as the lily, and cast forth his roots as Lebanon.",
    ref: "Hosea 14:5",
    marked: "I will be as the ((dew)) unto Israel: ==he shall grow as the lily==, and cast forth his roots as Lebanon.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 67 - Mon Mar 8
  {
    text: "And he shall be like a tree planted by the rivers of water, that bringeth forth his fruit in his season; his leaf also shall not wither; and whatsoever he doeth shall prosper.",
    ref: "Psalm 1:3",
    marked: "And he shall be __like a tree planted by the rivers of water__, that bringeth forth his fruit ((in his season)); his leaf also shall not wither; and ==whatsoever he doeth shall prosper==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 68 - Tue Mar 9
  {
    text: "Blessed is the man that trusteth in the LORD, and whose hope the LORD is.",
    ref: "Jeremiah 17:7",
    marked: "++Blessed is the man that trusteth in the LORD++, and whose ((hope)) the LORD is.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 69 - Wed Mar 10
  {
    text: "And the LORD shall guide thee continually, and satisfy thy soul in drought, and make fat thy bones: and thou shalt be like a watered garden, and like a spring of water, whose waters fail not.",
    ref: "Isaiah 58:11",
    marked: "And ==the LORD shall guide thee continually==, and satisfy thy soul in drought, and make fat thy bones: and __thou shalt be like a watered garden__, and like a spring of water, whose waters ((fail not)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 70 - Thu Mar 11
  {
    text: "For as the earth bringeth forth her bud, and as the garden causeth the things that are sown in it to spring forth; so the Lord GOD will cause righteousness and praise to spring forth before all the nations.",
    ref: "Isaiah 61:11",
    marked: "For as the earth bringeth forth her ((bud)), and as the garden causeth the things that are sown in it to spring forth; so ==the Lord GOD will cause righteousness and praise to spring forth== before all the nations.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 71 - Fri Mar 12
  {
    text: "For the earth bringeth forth fruit of herself; first the blade, then the ear, after that the full corn in the ear.",
    ref: "Mark 4:28",
    marked: "For the earth bringeth forth fruit of herself; <<first the blade, then the ear, after that the full corn in the ear>>.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 72 - Sat Mar 13
  {
    text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.",
    ref: "Galatians 6:9",
    marked: "And ~~let us not be weary in well doing~~: for ==in due season we shall reap==, if we ((faint not)).",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 73 - Sun Mar 14
  {
    text: "I am the vine, ye are the branches: He that abideth in me, and I in him, the same bringeth forth much fruit: for without me ye can do nothing.",
    ref: "John 15:5",
    marked: "I am the vine, ye are the branches: He that ((abideth)) in me, and I in him, ==the same bringeth forth much fruit==: for ~~without me ye can do nothing~~.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 74 - Mon Mar 15
  {
    text: "But the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance: against such there is no law.",
    ref: "Galatians 5:22-23",
    marked: "But the ((fruit of the Spirit)) is <<love, joy, peace, longsuffering, gentleness, goodness, faith, Meekness, temperance>>: against such there is no law.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 75 - Tue Mar 16
  {
    text: "The righteous shall flourish like the palm tree: he shall grow like a cedar in Lebanon.",
    ref: "Psalm 92:12",
    marked: "==The righteous shall flourish like the palm tree==: he shall grow like a cedar in Lebanon.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 76 - Wed Mar 17
  {
    text: "forgetting those things which are behind, and reaching forth unto those things which are before, I press toward the mark for the prize of the high calling of God in Christ Jesus.",
    ref: "Philippians 3:13b-14",
    marked: "~~forgetting those things which are behind~~, and reaching forth unto those things which are before, [[I press toward the mark]] for the prize of the ((high calling)) of God in Christ Jesus.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 77 - Thu Mar 18
  {
    text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.",
    ref: "2 Corinthians 5:17",
    marked: "Therefore if any man be in Christ, ==he is a new creature==: old things are passed away; behold, ++all things are become new++.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 78 - Fri Mar 19
  {
    text: "A new heart also will I give you, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an heart of flesh.",
    ref: "Ezekiel 36:26",
    marked: "==A new heart also will I give you==, and a new spirit will I put within you: and I will take away the stony heart out of your flesh, and I will give you an ((heart of flesh)).",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 79 - Sat Mar 20
  {
    text: "Yea, the LORD shall give that which is good; and our land shall yield her increase.",
    ref: "Psalm 85:12",
    marked: "Yea, ==the LORD shall give that which is good==; and our land shall yield her increase.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 80 - Sun Mar 21
  {
    text: "Thou crownest the year with thy goodness; and thy paths drop fatness.",
    ref: "Psalm 65:11",
    marked: "==Thou crownest the year with thy goodness==; and thy paths drop fatness.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 81 - Mon Mar 22
  {
    text: "Wherefore, if God so clothe the grass of the field, which to day is, and to morrow is cast into the oven, shall he not much more clothe you, O ye of little faith?",
    ref: "Matthew 6:30",
    marked: "Wherefore, if God so clothe the grass of the field, which to day is, and to morrow is cast into the oven, ++shall he not much more clothe you++, ~~O ye of little faith~~?",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 82 - Tue Mar 23
  {
    text: "The grass withereth, the flower fadeth: but the word of our God shall stand for ever.",
    ref: "Isaiah 40:8",
    marked: "~~The grass withereth, the flower fadeth~~: but ++the word of our God shall stand for ever++.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 83 - Wed Mar 24
  {
    text: "And let the beauty of the LORD our God be upon us: and establish thou the work of our hands upon us; yea, the work of our hands establish thou it.",
    ref: "Psalm 90:17",
    marked: "And ==let the beauty of the LORD our God be upon us==: and __establish thou the work of our hands upon us__; yea, the work of our hands establish thou it.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 84 - Thu Mar 25
  {
    text: "They that sow in tears shall reap in joy.",
    ref: "Psalm 126:5",
    marked: "They that ~~sow in tears~~ ==shall reap in joy==.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 85 - Fri Mar 26
  {
    text: "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.",
    ref: "Isaiah 53:5",
    marked: "But he was ((wounded)) for our transgressions, he was bruised for our iniquities: __the chastisement of our peace was upon him__; and ++with his stripes we are healed++.",
    label: "Good Friday",
    frame: "gold",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 86 - Sat Mar 27
  {
    text: "I wait for the LORD, my soul doth wait, and in his word do I hope.",
    ref: "Psalm 130:5",
    marked: "I ((wait)) for the LORD, my soul doth wait, and ==in his word do I hope==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 87 - Sun Mar 28
  {
    text: "He is not here: for he is risen, as he said. Come, see the place where the Lord lay.",
    ref: "Matthew 28:6",
    marked: "He is not here: for ++he is risen++{*}, as he said. [[Come, see the place where the Lord lay]].",
    label: "Happy Easter",
    frame: "gold",
    bg: "bg_easter.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 88 - Mon Mar 29
  {
    text: "Jesus said unto her, I am the resurrection, and the life: he that believeth in me, though he were dead, yet shall he live.",
    ref: "John 11:25",
    marked: "Jesus said unto her, ++I am the resurrection, and the life++: he that believeth in me, ==though he were dead, yet shall he live==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 89 - Tue Mar 30
  {
    text: "But thanks be to God, which giveth us the victory through our Lord Jesus Christ.",
    ref: "1 Corinthians 15:57",
    marked: "But ((thanks)) be to God, ==which giveth us the victory== through our Lord Jesus Christ.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 90 - Wed Mar 31
  {
    text: "If ye then be risen with Christ, seek those things which are above, where Christ sitteth on the right hand of God.",
    ref: "Colossians 3:1",
    marked: "If ye then be ((risen)) with Christ, [[seek those things which are above]], where Christ sitteth on the right hand of God.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 91 - Thu Apr 1
  {
    voice: "voice/april.m4a",
    text: "Behold, God is my salvation; I will trust, and not be afraid: for the LORD JEHOVAH is my strength and my song; he also is become my salvation.",
    ref: "Isaiah 12:2",
    marked: "Behold, ==God is my salvation==; __I will trust, and not be afraid__: for the LORD JEHOVAH is ((my strength and my song)); he also is become my salvation.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 92 - Fri Apr 2
  {
    text: "And hope maketh not ashamed; because the love of God is shed abroad in our hearts by the Holy Ghost which is given unto us.",
    ref: "Romans 5:5",
    marked: "And ((hope)) maketh not ashamed; because ==the love of God is shed abroad in our hearts== by the Holy Ghost which is given unto us.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 93 - Sat Apr 3
  {
    text: "Now faith is the substance of things hoped for, the evidence of things not seen.",
    ref: "Hebrews 11:1",
    marked: "Now ++faith is the substance of things hoped for++, __the evidence of things not seen__.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 94 - Sun Apr 4
  {
    text: "Rejoicing in hope; patient in tribulation; continuing instant in prayer.",
    ref: "Romans 12:12",
    marked: "<<Rejoicing in hope; patient in tribulation; continuing instant in prayer>>.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 95 - Mon Apr 5
  {
    text: "But I will hope continually, and will yet praise thee more and more.",
    ref: "Psalm 71:14",
    marked: "But ==I will hope continually==, and will __yet praise thee more and more__.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 96 - Tue Apr 6
  {
    text: "My soul, wait thou only upon God; for my expectation is from him.",
    ref: "Psalm 62:5",
    marked: "My soul, [[wait thou only upon God]]; for my ((expectation)) is from him.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 97 - Wed Apr 7
  {
    text: "Let thy mercy, O LORD, be upon us, according as we hope in thee.",
    ref: "Psalm 33:22",
    marked: "==Let thy mercy, O LORD, be upon us==, according as we hope in thee.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 98 - Thu Apr 8
  {
    text: "The LORD is good unto them that wait for him, to the soul that seeketh him.",
    ref: "Lamentations 3:25",
    marked: "==The LORD is good unto them that wait for him==, to the soul that seeketh him.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 99 - Fri Apr 9
  {
    text: "Therefore I will look unto the LORD; I will wait for the God of my salvation: my God will hear me.",
    ref: "Micah 7:7",
    marked: "Therefore __I will look unto the LORD__; I will wait for the God of my salvation: ==my God will hear me==.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 100 - Sat Apr 10
  {
    text: "Lead me in thy truth, and teach me: for thou art the God of my salvation; on thee do I wait all the day.",
    ref: "Psalm 25:5",
    marked: "[[Lead me in thy truth, and teach me]]: for thou art the God of my salvation; on thee do I ((wait)) all the day.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 101 - Sun Apr 11
  {
    text: "In returning and rest shall ye be saved; in quietness and in confidence shall be your strength.",
    ref: "Isaiah 30:15b",
    marked: "In returning and ((rest)) shall ye be saved; ==in quietness and in confidence shall be your strength==.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 102 - Mon Apr 12
  {
    text: "He healeth the broken in heart, and bindeth up their wounds.",
    ref: "Psalm 147:3",
    marked: "++He healeth the broken in heart++, and __bindeth up their wounds__.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 103 - Tue Apr 13
  {
    text: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
    ref: "Psalm 34:18",
    marked: "==The LORD is nigh unto them that are of a broken heart==; and saveth such as be of a contrite spirit.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 104 - Wed Apr 14
  {
    text: "Thou hast turned for me my mourning into dancing: thou hast put off my sackcloth, and girded me with gladness.",
    ref: "Psalm 30:11",
    marked: "==Thou hast turned for me my mourning into dancing==: thou hast put off my sackcloth, and girded me with ((gladness)).",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 105 - Thu Apr 15
  {
    text: "to give unto them beauty for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness.",
    ref: "Isaiah 61:3b",
    marked: "to give unto them <<beauty for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness>>.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 106 - Fri Apr 16
  {
    text: "And they that know thy name will put their trust in thee: for thou, LORD, hast not forsaken them that seek thee.",
    ref: "Psalm 9:10",
    marked: "And they that know thy name will put their ((trust)) in thee: for ==thou, LORD, hast not forsaken them that seek thee==.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 107 - Sat Apr 17
  {
    text: "Cast thy burden upon the LORD, and he shall sustain thee: he shall never suffer the righteous to be moved.",
    ref: "Psalm 55:22",
    marked: "[[Cast thy burden upon the LORD]], and ==he shall sustain thee==: he shall never suffer the righteous to be moved.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 108 - Sun Apr 18
  {
    text: "In the multitude of my thoughts within me thy comforts delight my soul.",
    ref: "Psalm 94:19",
    marked: "In ~~the multitude of my thoughts~~ within me ==thy comforts delight my soul==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 109 - Mon Apr 19
  {
    text: "Can a woman forget her sucking child, that she should not have compassion on the son of her womb? yea, they may forget, yet will I not forget thee.",
    ref: "Isaiah 49:15",
    marked: "~~Can a woman forget her sucking child~~, that she should not have compassion on the son of her womb? yea, they may forget, ++yet will I not forget thee++.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 110 - Tue Apr 20
  {
    text: "He shall cover thee with his feathers, and under his wings shalt thou trust: his truth shall be thy shield and buckler.",
    ref: "Psalm 91:4",
    marked: "He shall cover thee with his feathers, and ==under his wings shalt thou trust==: his truth shall be thy ((shield and buckler)).",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 111 - Wed Apr 21
  {
    text: "For he shall give his angels charge over thee, to keep thee in all thy ways.",
    ref: "Psalm 91:11",
    marked: "For ==he shall give his angels charge over thee==, to keep thee in all thy ways.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 112 - Thu Apr 22
  {
    text: "The LORD is my rock, and my fortress, and my deliverer; my God, my strength, in whom I will trust; my buckler, and the horn of my salvation, and my high tower.",
    ref: "Psalm 18:2",
    marked: "The LORD is <<my rock, and my fortress, and my deliverer>>; my God, my strength, in whom I will ((trust)); my buckler, and the horn of my salvation, and ==my high tower==.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 113 - Fri Apr 23
  {
    text: "The LORD is good, a strong hold in the day of trouble; and he knoweth them that trust in him.",
    ref: "Nahum 1:7",
    marked: "==The LORD is good, a strong hold in the day of trouble==; and he ((knoweth)) them that trust in him.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 114 - Sat Apr 24
  {
    text: "The LORD is my strength and my shield; my heart trusted in him, and I am helped: therefore my heart greatly rejoiceth; and with my song will I praise him.",
    ref: "Psalm 28:7",
    marked: "==The LORD is my strength and my shield==; __my heart trusted in him, and I am helped__: therefore my heart greatly rejoiceth; and with my song will I praise him.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 115 - Sun Apr 25
  {
    text: "My flesh and my heart faileth: but God is the strength of my heart, and my portion for ever.",
    ref: "Psalm 73:26",
    marked: "~~My flesh and my heart faileth~~: but ++God is the strength of my heart, and my portion for ever++.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 116 - Mon Apr 26
  {
    text: "Why art thou cast down, O my soul? and why art thou disquieted within me? hope thou in God: for I shall yet praise him, who is the health of my countenance, and my God.",
    ref: "Psalm 42:11",
    marked: "~~Why art thou cast down, O my soul~~? and why art thou disquieted within me? [[hope thou in God]]: for ==I shall yet praise him==, who is the health of my countenance, and my God.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 117 - Tue Apr 27
  {
    text: "I waited patiently for the LORD; and he inclined unto me, and heard my cry.",
    ref: "Psalm 40:1",
    marked: "I ((waited patiently)) for the LORD; and ==he inclined unto me, and heard my cry==.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 118 - Wed Apr 28
  {
    text: "The LORD is nigh unto all them that call upon him, to all that call upon him in truth.",
    ref: "Psalm 145:18",
    marked: "==The LORD is nigh unto all them that call upon him==, to all that call upon him in truth.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 119 - Thu Apr 29
  {
    text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
    ref: "Romans 8:28",
    marked: "And we know that ++all things work together for good++ to them that love God, to them who are the called according to ((his purpose)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 120 - Fri Apr 30
  {
    text: "What shall we then say to these things? If God be for us, who can be against us?",
    ref: "Romans 8:31",
    marked: "What shall we then say to these things? ++If God be for us, who can be against us++{*}?",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 121 - Sat May 1
  {
    voice: "voice/may.m4a",
    text: "Make a joyful noise unto the LORD, all the earth: make a loud noise, and rejoice, and sing praise.",
    ref: "Psalm 98:4",
    marked: "[[Make a joyful noise unto the LORD]], all the earth: make a loud noise, and ((rejoice)), and sing praise.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 122 - Sun May 2
  {
    text: "The LORD hath done great things for us; whereof we are glad.",
    ref: "Psalm 126:3",
    marked: "==The LORD hath done great things for us==; whereof we are glad.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 123 - Mon May 3
  {
    text: "O come, let us sing unto the LORD: let us make a joyful noise to the rock of our salvation.",
    ref: "Psalm 95:1",
    marked: "O come, [[let us sing unto the LORD]]: let us make a joyful noise to the ((rock of our salvation)).",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 124 - Tue May 4
  {
    text: "neither be ye sorry; for the joy of the LORD is your strength.",
    ref: "Nehemiah 8:10b",
    marked: "~~neither be ye sorry~~; for ++the joy of the LORD is your strength++.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 125 - Wed May 5
  {
    text: "Therefore my heart is glad, and my glory rejoiceth: my flesh also shall rest in hope.",
    ref: "Psalm 16:9",
    marked: "Therefore my heart is ((glad)), and my glory rejoiceth: ==my flesh also shall rest in hope==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 126 - Thu May 6
  {
    text: "But let all those that put their trust in thee rejoice: let them ever shout for joy, because thou defendest them: let them also that love thy name be joyful in thee.",
    ref: "Psalm 5:11",
    marked: "But let all those that put their ((trust)) in thee rejoice: ==let them ever shout for joy==, because __thou defendest them__: let them also that love thy name be joyful in thee.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 127 - Fri May 7
  {
    text: "Be glad in the LORD, and rejoice, ye righteous: and shout for joy, all ye that are upright in heart.",
    ref: "Psalm 32:11",
    marked: "[[Be glad in the LORD, and rejoice]], ye righteous: and shout for joy, all ye that are ((upright in heart)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 128 - Sat May 8
  {
    text: "Thou hast put gladness in my heart, more than in the time that their corn and their wine increased.",
    ref: "Psalm 4:7",
    marked: "==Thou hast put gladness in my heart==, more than in the time that their corn and their wine increased.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 129 - Sun May 9
  {
    voice: "voice/mothers-day.m4a",
    text: "Her children arise up, and call her blessed; her husband also, and he praiseth her. Many daughters have done virtuously, but thou excellest them all.",
    ref: "Proverbs 31:28-29",
    marked: "++Her children arise up, and call her blessed++; her husband also, and he praiseth her. Many daughters have done virtuously, but ==thou excellest them all==.",
    label: "Happy Mother's Day",
    frame: "gold",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 130 - Mon May 10
  {
    text: "A merry heart doeth good like a medicine: but a broken spirit drieth the bones.",
    ref: "Proverbs 17:22",
    marked: "==A merry heart doeth good like a medicine==: but ~~a broken spirit drieth the bones~~.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 131 - Tue May 11
  {
    text: "A merry heart maketh a cheerful countenance: but by sorrow of the heart the spirit is broken.",
    ref: "Proverbs 15:13",
    marked: "==A merry heart maketh a cheerful countenance==: but by sorrow of the heart the spirit is broken.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 132 - Wed May 12
  {
    text: "The light of the eyes rejoiceth the heart: and a good report maketh the bones fat.",
    ref: "Proverbs 15:30",
    marked: "==The light of the eyes rejoiceth the heart==: and a ((good report)) maketh the bones fat.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 133 - Thu May 13
  {
    text: "For the LORD shall comfort Zion: he will comfort all her waste places; and he will make her wilderness like Eden, and her desert like the garden of the LORD; joy and gladness shall be found therein, thanksgiving, and the voice of melody.",
    ref: "Isaiah 51:3",
    marked: "==For the LORD shall comfort Zion==: he will comfort all her waste places; and __he will make her wilderness like Eden__, and her desert like the garden of the LORD; <<joy and gladness shall be found therein>>, thanksgiving, and the voice of melody.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 134 - Fri May 14
  {
    text: "I am the rose of Sharon, and the lily of the valleys.",
    ref: "Song of Solomon 2:1",
    marked: "I am the ((rose of Sharon)), and the ((lily of the valleys)).",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 135 - Sat May 15
  {
    text: "As the lily among thorns, so is my love among the daughters.",
    ref: "Song of Solomon 2:2",
    marked: "==As the lily among thorns==, so is my love among the daughters.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 136 - Sun May 16
  {
    text: "My beloved is gone down into his garden, to the beds of spices, to feed in the gardens, and to gather lilies.",
    ref: "Song of Solomon 6:2",
    marked: "__My beloved is gone down into his garden__, to the beds of spices, to feed in the gardens, and to ((gather lilies)).",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 137 - Mon May 17
  {
    text: "He shall cause them that come of Jacob to take root: Israel shall blossom and bud, and fill the face of the world with fruit.",
    ref: "Isaiah 27:6",
    marked: "He shall cause them that come of Jacob to ((take root)): ==Israel shall blossom and bud==, and fill the face of the world with fruit.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 138 - Tue May 18
  {
    text: "As one whom his mother comforteth, so will I comfort you; and ye shall be comforted in Jerusalem.",
    ref: "Isaiah 66:13",
    marked: "As one whom ((his mother)) comforteth, ++so will I comfort you++; and ye shall be comforted in Jerusalem.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 139 - Wed May 19
  {
    text: "Let the heavens rejoice, and let the earth be glad; let the sea roar, and the fulness thereof.",
    ref: "Psalm 96:11",
    marked: "<<Let the heavens rejoice, and let the earth be glad>>; let the sea roar, and the fulness thereof.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 140 - Thu May 20
  {
    text: "O LORD, how manifold are thy works! in wisdom hast thou made them all: the earth is full of thy riches.",
    ref: "Psalm 104:24",
    marked: "O LORD, how ((manifold)) are thy works! in wisdom hast thou made them all: ==the earth is full of thy riches==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 141 - Fri May 21
  {
    text: "I will sing unto the LORD as long as I live: I will sing praise to my God while I have my being.",
    ref: "Psalm 104:33",
    marked: "__I will sing unto the LORD as long as I live__: I will sing praise to my God while I have my being.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 142 - Sat May 22
  {
    text: "The heavens declare the glory of God; and the firmament sheweth his handywork.",
    ref: "Psalm 19:1",
    marked: "==The heavens declare the glory of God==; and the firmament sheweth his ((handywork)).",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 143 - Sun May 23
  {
    text: "O LORD our Lord, how excellent is thy name in all the earth! who hast set thy glory above the heavens.",
    ref: "Psalm 8:1",
    marked: "O LORD our Lord, ++how excellent is thy name in all the earth++! who hast set thy glory above the heavens.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 144 - Mon May 24
  {
    text: "The earth is the LORD’s, and the fulness thereof; the world, and they that dwell therein.",
    ref: "Psalm 24:1",
    marked: "++The earth is the LORD’s++, and the fulness thereof; the world, and they that dwell therein.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 145 - Tue May 25
  {
    text: "He loveth righteousness and judgment: the earth is full of the goodness of the LORD.",
    ref: "Psalm 33:5",
    marked: "He loveth righteousness and judgment: ==the earth is full of the goodness of the LORD==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 146 - Wed May 26
  {
    text: "The pastures are clothed with flocks; the valleys also are covered over with corn; they shout for joy, they also sing.",
    ref: "Psalm 65:13",
    marked: "The ((pastures)) are clothed with flocks; the valleys also are covered over with corn; __they shout for joy, they also sing__.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 147 - Thu May 27
  {
    text: "For thou, LORD, hast made me glad through thy work: I will triumph in the works of thy hands.",
    ref: "Psalm 92:4",
    marked: "For thou, LORD, ==hast made me glad through thy work==: I will triumph in the works of thy hands.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 148 - Fri May 28
  {
    text: "For the LORD taketh pleasure in his people: he will beautify the meek with salvation.",
    ref: "Psalm 149:4",
    marked: "For ==the LORD taketh pleasure in his people==: he will ((beautify)) the meek with salvation.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 149 - Sat May 29
  {
    text: "And the ransomed of the LORD shall return, and come to Zion with songs and everlasting joy upon their heads: they shall obtain joy and gladness, and sorrow and sighing shall flee away.",
    ref: "Isaiah 35:10",
    marked: "And the ((ransomed)) of the LORD shall return, and come to Zion with songs and ==everlasting joy upon their heads==: they shall obtain joy and gladness, and ++sorrow and sighing shall flee away++.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 150 - Sun May 30
  {
    text: "Yet I will rejoice in the LORD, I will joy in the God of my salvation.",
    ref: "Habakkuk 3:18",
    marked: "Yet ++I will rejoice in the LORD++, I will joy in the God of my salvation.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 151 - Mon May 31
  {
    text: "Greater love hath no man than this, that a man lay down his life for his friends.",
    ref: "John 15:13",
    marked: "++Greater love hath no man than this++, that a man lay down his life for his friends.",
    label: "Memorial Day",
    frame: "gold",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 152 - Tue Jun 1
  {
    voice: "voice/june.m4a",
    text: "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you. Let not your heart be troubled, neither let it be afraid.",
    ref: "John 14:27",
    marked: "==Peace I leave with you, my peace I give unto you==: ((not as the world giveth)), give I unto you. ~~Let not your heart be troubled, neither let it be afraid~~.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 153 - Wed Jun 2
  {
    text: "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.",
    ref: "Isaiah 26:3",
    marked: "==Thou wilt keep him in perfect peace==, whose mind is ((stayed on thee)): because he trusteth in thee.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 154 - Thu Jun 3
  {
    text: "I will both lay me down in peace, and sleep: for thou, LORD, only makest me dwell in safety.",
    ref: "Psalm 4:8",
    marked: "==I will both lay me down in peace, and sleep==: for thou, LORD, only makest me dwell in ((safety)).",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 155 - Fri Jun 4
  {
    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
    ref: "Matthew 11:28",
    marked: "[[Come unto me]], all ye that labour and are heavy laden, and ==I will give you rest==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 156 - Sat Jun 5
  {
    text: "The LORD will give strength unto his people; the LORD will bless his people with peace.",
    ref: "Psalm 29:11",
    marked: "The LORD will give ((strength)) unto his people; ==the LORD will bless his people with peace==.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 157 - Sun Jun 6
  {
    text: "Rest in the LORD, and wait patiently for him.",
    ref: "Psalm 37:7a",
    marked: "[[Rest in the LORD]], and __wait patiently for him__.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 158 - Mon Jun 7
  {
    text: "Be still, and know that I am God.",
    ref: "Psalm 46:10a",
    marked: "++Be still, and know that I am God++{*}.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 159 - Tue Jun 8
  {
    text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
    ref: "Psalm 23:4",
    marked: "Yea, though I walk through ~~the valley of the shadow of death~~, ++I will fear no evil: for thou art with me++; thy rod and thy staff they ((comfort)) me.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 160 - Wed Jun 9
  {
    text: "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
    ref: "Psalm 23:6",
    marked: "==Surely goodness and mercy shall follow me all the days of my life==: and I will dwell in the house of the LORD ((for ever)).",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 161 - Thu Jun 10
  {
    text: "These things I have spoken unto you, that in me ye might have peace. In the world ye shall have tribulation: but be of good cheer; I have overcome the world.",
    ref: "John 16:33",
    marked: "These things I have spoken unto you, that in me ye might have peace. ~~In the world ye shall have tribulation~~: but [[be of good cheer]]; ++I have overcome the world++.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 162 - Fri Jun 11
  {
    text: "And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.",
    ref: "Colossians 3:15",
    marked: "And [[let the peace of God rule in your hearts]], to the which also ye are called in one body; and be ye ((thankful)).",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 163 - Sat Jun 12
  {
    text: "Now the Lord of peace himself give you peace always by all means. The Lord be with you all.",
    ref: "2 Thessalonians 3:16",
    marked: "Now ==the Lord of peace himself give you peace always by all means==. The Lord be with you all.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 164 - Sun Jun 13
  {
    text: "And my people shall dwell in a peaceable habitation, and in sure dwellings, and in quiet resting places.",
    ref: "Isaiah 32:18",
    marked: "And my people shall dwell in a peaceable habitation, and in sure dwellings, and ==in quiet resting places==.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 165 - Mon Jun 14
  {
    text: "Great peace have they which love thy law: and nothing shall offend them.",
    ref: "Psalm 119:165",
    marked: "==Great peace have they which love thy law==: and nothing shall offend them.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 166 - Tue Jun 15
  {
    text: "When thou liest down, thou shalt not be afraid: yea, thou shalt lie down, and thy sleep shall be sweet.",
    ref: "Proverbs 3:24",
    marked: "When thou liest down, ~~thou shalt not be afraid~~: yea, thou shalt lie down, and ==thy sleep shall be sweet==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 167 - Wed Jun 16
  {
    text: "It is vain for you to rise up early, to sit up late, to eat the bread of sorrows: for so he giveth his beloved sleep.",
    ref: "Psalm 127:2",
    marked: "~~It is vain~~ for you to rise up early, to sit up late, to eat the bread of sorrows: for so ==he giveth his beloved sleep==.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 168 - Thu Jun 17
  {
    text: "I laid me down and slept; I awaked; for the LORD sustained me.",
    ref: "Psalm 3:5",
    marked: "I laid me down and slept; I awaked; for ==the LORD sustained me==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 169 - Fri Jun 18
  {
    text: "Return unto thy rest, O my soul; for the LORD hath dealt bountifully with thee.",
    ref: "Psalm 116:7",
    marked: "[[Return unto thy rest, O my soul]]; for the LORD hath dealt ((bountifully)) with thee.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 170 - Sat Jun 19
  {
    text: "And he said, My presence shall go with thee, and I will give thee rest.",
    ref: "Exodus 33:14",
    marked: "And he said, ++My presence shall go with thee++, and ==I will give thee rest==.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 171 - Sun Jun 20
  {
    text: "There remaineth therefore a rest to the people of God.",
    ref: "Hebrews 4:9",
    marked: "==There remaineth therefore a rest== to the people of God.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 172 - Mon Jun 21
  {
    text: "And he said unto them, Come ye yourselves apart into a desert place, and rest a while.",
    ref: "Mark 6:31a",
    marked: "And he said unto them, [[Come ye yourselves apart]] into a desert place, and ((rest a while)).",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 173 - Tue Jun 22
  {
    text: "And I said, Oh that I had wings like a dove! for then would I fly away, and be at rest.",
    ref: "Psalm 55:6",
    marked: "And I said, Oh that I had ((wings like a dove))! for then would I fly away, and ==be at rest==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 174 - Wed Jun 23
  {
    text: "Truly my soul waiteth upon God: from him cometh my salvation.",
    ref: "Psalm 62:1",
    marked: "Truly my soul ((waiteth)) upon God: ==from him cometh my salvation==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 175 - Thu Jun 24
  {
    text: "Surely I have behaved and quieted myself, as a child that is weaned of his mother: my soul is even as a weaned child.",
    ref: "Psalm 131:2",
    marked: "Surely I have behaved and __quieted myself__, as a child that is weaned of his mother: my soul is even as a ((weaned child)).",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 176 - Fri Jun 25
  {
    text: "He that dwelleth in the secret place of the most High shall abide under the shadow of the Almighty.",
    ref: "Psalm 91:1",
    marked: "He that dwelleth in the ((secret place)) of the most High ==shall abide under the shadow of the Almighty==.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 177 - Sat Jun 26
  {
    text: "I will say of the LORD, He is my refuge and my fortress: my God; in him will I trust.",
    ref: "Psalm 91:2",
    marked: "I will say of the LORD, ++He is my refuge and my fortress++: my God; in him will I ((trust)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 178 - Sun Jun 27
  {
    text: "The LORD shall preserve thee from all evil: he shall preserve thy soul. The LORD shall preserve thy going out and thy coming in from this time forth, and even for evermore.",
    ref: "Psalm 121:7-8",
    marked: "==The LORD shall preserve thee from all evil==: he shall preserve thy soul. The LORD shall preserve __thy going out and thy coming in__ from this time forth, and even ((for evermore)).",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 179 - Mon Jun 28
  {
    text: "For the mountains shall depart, and the hills be removed; but my kindness shall not depart from thee, neither shall the covenant of my peace be removed, saith the LORD that hath mercy on thee.",
    ref: "Isaiah 54:10",
    marked: "For ~~the mountains shall depart~~, and the hills be removed; but ++my kindness shall not depart from thee++, neither shall the covenant of my ((peace)) be removed, saith the LORD that hath mercy on thee.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 180 - Tue Jun 29
  {
    text: "Therefore being justified by faith, we have peace with God through our Lord Jesus Christ.",
    ref: "Romans 5:1",
    marked: "Therefore being ((justified)) by faith, ++we have peace with God++ through our Lord Jesus Christ.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 181 - Wed Jun 30
  {
    text: "Peace be within thy walls, and prosperity within thy palaces.",
    ref: "Psalm 122:7",
    marked: "==Peace be within thy walls==, and prosperity within thy palaces.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 182 - Thu Jul 1
  {
    voice: "voice/july.m4a",
    text: "I can do all things through Christ which strengtheneth me.",
    ref: "Philippians 4:13",
    marked: "++I can do all things through Christ++{*} which strengtheneth me.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 183 - Fri Jul 2
  {
    text: "It is God that girdeth me with strength, and maketh my way perfect.",
    ref: "Psalm 18:32",
    marked: "It is God that girdeth me with ((strength)), and ==maketh my way perfect==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 184 - Sat Jul 3
  {
    text: "God is our refuge and strength, a very present help in trouble.",
    ref: "Psalm 46:1",
    marked: "God is our ((refuge and strength)), ==a very present help in trouble==.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 185 - Sun Jul 4
  {
    text: "Stand fast therefore in the liberty wherewith Christ hath made us free, and be not entangled again with the yoke of bondage.",
    ref: "Galatians 5:1",
    marked: "[[Stand fast therefore in the liberty]] wherewith Christ hath made us free, and ~~be not entangled again with the yoke of bondage~~.",
    label: "Independence Day",
    frame: "gold",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 186 - Mon Jul 5
  {
    text: "Finally, my brethren, be strong in the Lord, and in the power of his might.",
    ref: "Ephesians 6:10",
    marked: "Finally, my brethren, [[be strong in the Lord]], and in the ((power of his might)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 187 - Tue Jul 6
  {
    text: "For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.",
    ref: "2 Timothy 1:7",
    marked: "For God hath not given us ~~the spirit of fear~~; but <<of power, and of love, and of a sound mind>>.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 188 - Wed Jul 7
  {
    text: "Be of good courage, and he shall strengthen your heart, all ye that hope in the LORD.",
    ref: "Psalm 31:24",
    marked: "[[Be of good courage]], and ==he shall strengthen your heart==, all ye that hope in the LORD.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 189 - Thu Jul 8
  {
    text: "Wait on the LORD: be of good courage, and he shall strengthen thine heart: wait, I say, on the LORD.",
    ref: "Psalm 27:14",
    marked: "[[Wait on the LORD]]: be of good courage, and ==he shall strengthen thine heart==: wait, I say, on the LORD.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 190 - Fri Jul 9
  {
    text: "He giveth power to the faint; and to them that have no might he increaseth strength.",
    ref: "Isaiah 40:29",
    marked: "==He giveth power to the faint==; and to them that have no might he ((increaseth strength)).",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 191 - Sat Jul 10
  {
    text: "And he said unto me, My grace is sufficient for thee: for my strength is made perfect in weakness.",
    ref: "2 Corinthians 12:9a",
    marked: "And he said unto me, ++My grace is sufficient for thee++: for ==my strength is made perfect in weakness==.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 192 - Sun Jul 11
  {
    text: "My soul melteth for heaviness: strengthen thou me according unto thy word.",
    ref: "Psalm 119:28",
    marked: "~~My soul melteth for heaviness~~: __strengthen thou me according unto thy word__.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 193 - Mon Jul 12
  {
    text: "The LORD is my strength and song, and he is become my salvation: he is my God, and I will prepare him an habitation; my father’s God, and I will exalt him.",
    ref: "Exodus 15:2",
    marked: "==The LORD is my strength and song==, and he is become my ((salvation)): he is my God, and I will prepare him an habitation; my father’s God, and __I will exalt him__.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 194 - Tue Jul 13
  {
    text: "But I will sing of thy power; yea, I will sing aloud of thy mercy in the morning: for thou hast been my defence and refuge in the day of my trouble.",
    ref: "Psalm 59:16",
    marked: "But I will sing of thy power; yea, __I will sing aloud of thy mercy in the morning__: for ==thou hast been my defence and refuge in the day of my trouble==.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 195 - Wed Jul 14
  {
    text: "In the day when I cried thou answeredst me, and strengthenedst me with strength in my soul.",
    ref: "Psalm 138:3",
    marked: "In the day when I ((cried)) thou answeredst me, and ==strengthenedst me with strength in my soul==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 196 - Thu Jul 15
  {
    text: "In God is my salvation and my glory: the rock of my strength, and my refuge, is in God.",
    ref: "Psalm 62:7",
    marked: "==In God is my salvation and my glory==: the ((rock of my strength)), and my refuge, is in God.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 197 - Fri Jul 16
  {
    text: "The LORD God is my strength, and he will make my feet like hinds’ feet, and he will make me to walk upon mine high places.",
    ref: "Habakkuk 3:19a",
    marked: "==The LORD God is my strength==, and he will make my feet like hinds’ feet, and __he will make me to walk upon mine high places__.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 198 - Sat Jul 17
  {
    text: "For I the LORD thy God will hold thy right hand, saying unto thee, Fear not; I will help thee.",
    ref: "Isaiah 41:13",
    marked: "For ==I the LORD thy God will hold thy right hand==, saying unto thee, ~~Fear not~~; ++I will help thee++.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 199 - Sun Jul 18
  {
    text: "When thou passest through the waters, I will be with thee; and through the rivers, they shall not overflow thee: when thou walkest through the fire, thou shalt not be burned; neither shall the flame kindle upon thee.",
    ref: "Isaiah 43:2",
    marked: "When thou passest through the waters, ==I will be with thee==; and through the rivers, they shall not overflow thee: ~~when thou walkest through the fire~~, ++thou shalt not be burned++; neither shall the flame kindle upon thee.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 200 - Mon Jul 19
  {
    text: "Thy shoes shall be iron and brass; and as thy days, so shall thy strength be.",
    ref: "Deuteronomy 33:25",
    marked: "Thy shoes shall be iron and brass; and ==as thy days, so shall thy strength be==.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 201 - Tue Jul 20
  {
    text: "Though an host should encamp against me, my heart shall not fear: though war should rise against me, in this will I be confident.",
    ref: "Psalm 27:3",
    marked: "~~Though an host should encamp against me~~, __my heart shall not fear__: though war should rise against me, in this will I be ((confident)).",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 202 - Wed Jul 21
  {
    text: "What time I am afraid, I will trust in thee.",
    ref: "Psalm 56:3",
    marked: "~~What time I am afraid~~, ++I will trust in thee++.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 203 - Thu Jul 22
  {
    text: "The LORD is on my side; I will not fear: what can man do unto me?",
    ref: "Psalm 118:6",
    marked: "==The LORD is on my side==; __I will not fear__: what can man do unto me?",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 204 - Fri Jul 23
  {
    label: "My Favorite Verse",
    frame: "purple",
    text: "The LORD is my shepherd; I shall not want. He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
    ref: "Psalm 23:1-2",
    marked: "==The LORD is my shepherd==; __I shall not want__. He maketh me to lie down in green pastures: he ((leadeth)) me beside the still waters.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 205 - Sat Jul 24
  {
    text: "As the mountains are round about Jerusalem, so the LORD is round about his people from henceforth even for ever.",
    ref: "Psalm 125:2",
    marked: "As the mountains are round about Jerusalem, so ==the LORD is round about his people== from henceforth even ((for ever)).",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 206 - Sun Jul 25
  {
    text: "The name of the LORD is a strong tower: the righteous runneth into it, and is safe.",
    ref: "Proverbs 18:10",
    marked: "==The name of the LORD is a strong tower==: the righteous runneth into it, and is ((safe)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 207 - Mon Jul 26
  {
    text: "She girdeth her loins with strength, and strengtheneth her arms.",
    ref: "Proverbs 31:17",
    marked: "__She girdeth her loins with strength__, and ((strengtheneth her arms)).",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 208 - Tue Jul 27
  {
    text: "That he would grant you, according to the riches of his glory, to be strengthened with might by his Spirit in the inner man.",
    ref: "Ephesians 3:16",
    marked: "That he would grant you, according to the ((riches of his glory)), ==to be strengthened with might by his Spirit in the inner man==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 209 - Wed Jul 28
  {
    text: "Strengthened with all might, according to his glorious power, unto all patience and longsuffering with joyfulness.",
    ref: "Colossians 1:11",
    marked: "==Strengthened with all might==, according to his glorious power, unto all patience and longsuffering with ((joyfulness)).",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 210 - Thu Jul 29
  {
    text: "Seek the LORD and his strength, seek his face continually.",
    ref: "1 Chronicles 16:11",
    marked: "[[Seek the LORD and his strength]], __seek his face continually__.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 211 - Fri Jul 30
  {
    text: "They go from strength to strength, every one of them in Zion appeareth before God.",
    ref: "Psalm 84:7",
    marked: "==They go from strength to strength==, every one of them in Zion appeareth before God.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 212 - Sat Jul 31
  {
    text: "I will go in the strength of the Lord GOD: I will make mention of thy righteousness, even of thine only.",
    ref: "Psalm 71:16",
    marked: "__I will go in the strength of the Lord GOD__: I will make mention of thy ((righteousness)), even of thine only.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 213 - Sun Aug 1
  {
    voice: "voice/august.m4a",
    text: "for he hath said, I will never leave thee, nor forsake thee.",
    ref: "Hebrews 13:5b",
    marked: "for he hath said, ==I will never leave thee, nor forsake thee=={*}.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 214 - Mon Aug 2
  {
    text: "They that trust in the LORD shall be as mount Zion, which cannot be removed, but abideth for ever.",
    ref: "Psalm 125:1",
    marked: "==They that trust in the LORD shall be as mount Zion==, which cannot be removed, but ((abideth for ever)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 215 - Tue Aug 3
  {
    text: "Thy mercy, O LORD, is in the heavens; and thy faithfulness reacheth unto the clouds.",
    ref: "Psalm 36:5",
    marked: "Thy ((mercy)), O LORD, is in the heavens; and ==thy faithfulness reacheth unto the clouds==.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 216 - Wed Aug 4
  {
    text: "I will sing of the mercies of the LORD for ever: with my mouth will I make known thy faithfulness to all generations.",
    ref: "Psalm 89:1",
    marked: "__I will sing of the mercies of the LORD for ever__: with my mouth will I make known thy faithfulness to ((all generations)).",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 217 - Thu Aug 5
  {
    text: "Thy faithfulness is unto all generations: thou hast established the earth, and it abideth.",
    ref: "Psalm 119:90",
    marked: "==Thy faithfulness is unto all generations==: thou hast established the earth, and it ((abideth)).",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 218 - Fri Aug 6
  {
    text: "Know therefore that the LORD thy God, he is God, the faithful God, which keepeth covenant and mercy with them that love him and keep his commandments to a thousand generations.",
    ref: "Deuteronomy 7:9",
    marked: "Know therefore that the LORD thy God, he is God, ((the faithful God)), which ==keepeth covenant and mercy with them that love him== and keep his commandments __to a thousand generations__.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 219 - Sat Aug 7
  {
    text: "God is faithful, by whom ye were called unto the fellowship of his Son Jesus Christ our Lord.",
    ref: "1 Corinthians 1:9",
    marked: "++God is faithful++, by whom ye were called unto the ((fellowship)) of his Son Jesus Christ our Lord.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 220 - Sun Aug 8
  {
    text: "Faithful is he that calleth you, who also will do it.",
    ref: "1 Thessalonians 5:24",
    marked: "++Faithful is he that calleth you++, ==who also will do it==.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 221 - Mon Aug 9
  {
    text: "But the Lord is faithful, who shall stablish you, and keep you from evil.",
    ref: "2 Thessalonians 3:3",
    marked: "But ++the Lord is faithful++, ==who shall stablish you, and keep you from evil==.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 222 - Tue Aug 10
  {
    text: "To shew forth thy lovingkindness in the morning, and thy faithfulness every night.",
    ref: "Psalm 92:2",
    marked: "To shew forth <<thy lovingkindness in the morning, and thy faithfulness every night>>.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 223 - Wed Aug 11
  {
    text: "Some trust in chariots, and some in horses: but we will remember the name of the LORD our God.",
    ref: "Psalm 20:7",
    marked: "~~Some trust in chariots~~, and some in horses: but ++we will remember the name of the LORD our God++.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 224 - Thu Aug 12
  {
    text: "Jesus Christ the same yesterday, and to day, and for ever.",
    ref: "Hebrews 13:8",
    marked: "++Jesus Christ the same yesterday, and to day, and for ever++.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 225 - Fri Aug 13
  {
    text: "Commit thy way unto the LORD; trust also in him; and he shall bring it to pass.",
    ref: "Psalm 37:5",
    marked: "[[Commit thy way unto the LORD]]; trust also in him; and ==he shall bring it to pass==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 226 - Sat Aug 14
  {
    text: "Trust in the LORD, and do good; so shalt thou dwell in the land, and verily thou shalt be fed.",
    ref: "Psalm 37:3",
    marked: "[[Trust in the LORD, and do good]]; so shalt thou dwell in the land, and ==verily thou shalt be fed==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 227 - Sun Aug 15
  {
    text: "Blessed is that man that maketh the LORD his trust, and respecteth not the proud, nor such as turn aside to lies.",
    ref: "Psalm 40:4",
    marked: "==Blessed is that man that maketh the LORD his trust==, and respecteth not the proud, nor ~~such as turn aside to lies~~.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 228 - Mon Aug 16
  {
    voice: "voice/birthday.m4a",
    text: "I will praise thee; for I am fearfully and wonderfully made.",
    ref: "Psalm 139:14a",
    marked: "I will praise thee; for ++I am fearfully and wonderfully made++{*}.",
    label: "Happy Birthday",
    frame: "pink",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 229 - Tue Aug 17
  {
    text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
    ref: "Jeremiah 29:11",
    marked: "For I know the ((thoughts)) that I think toward you, saith the LORD, ==thoughts of peace, and not of evil==, ++to give you an expected end++.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 230 - Wed Aug 18
  {
    text: "For the LORD God is a sun and shield: the LORD will give grace and glory: no good thing will he withhold from them that walk uprightly.",
    ref: "Psalm 84:11",
    marked: "For the LORD God is ((a sun and shield)): the LORD will give grace and glory: ==no good thing will he withhold from them that walk uprightly==.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 231 - Thu Aug 19
  {
    text: "O LORD of hosts, blessed is the man that trusteth in thee.",
    ref: "Psalm 84:12",
    marked: "O LORD of hosts, ==blessed is the man that trusteth in thee==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 232 - Fri Aug 20
  {
    text: "For thou, Lord, art good, and ready to forgive; and plenteous in mercy unto all them that call upon thee.",
    ref: "Psalm 86:5",
    marked: "For thou, Lord, art good, and ((ready to forgive)); and ==plenteous in mercy unto all them that call upon thee==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 233 - Sat Aug 21
  {
    text: "The LORD will perfect that which concerneth me: thy mercy, O LORD, endureth for ever: forsake not the works of thine own hands.",
    ref: "Psalm 138:8",
    marked: "==The LORD will perfect that which concerneth me==: __thy mercy, O LORD, endureth for ever__: forsake not the works of thine own hands.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 234 - Sun Aug 22
  {
    text: "The fear of man bringeth a snare: but whoso putteth his trust in the LORD shall be safe.",
    ref: "Proverbs 29:25",
    marked: "~~The fear of man bringeth a snare~~: but ==whoso putteth his trust in the LORD shall be safe==.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 235 - Mon Aug 23
  {
    text: "Every word of God is pure: he is a shield unto them that put their trust in him.",
    ref: "Proverbs 30:5",
    marked: "++Every word of God is pure++: ==he is a shield unto them that put their trust in him==.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 236 - Tue Aug 24
  {
    text: "Trust ye in the LORD for ever: for in the LORD JEHOVAH is everlasting strength.",
    ref: "Isaiah 26:4",
    marked: "[[Trust ye in the LORD for ever]]: for in the LORD JEHOVAH is ((everlasting strength)).",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 237 - Wed Aug 25
  {
    text: "O LORD, thou art my God; I will exalt thee, I will praise thy name; for thou hast done wonderful things; thy counsels of old are faithfulness and truth.",
    ref: "Isaiah 25:1",
    marked: "O LORD, thou art my God; I will exalt thee, __I will praise thy name__; for thou hast done ((wonderful things)); ==thy counsels of old are faithfulness and truth==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 238 - Thu Aug 26
  {
    text: "The LORD is my portion, saith my soul; therefore will I hope in him.",
    ref: "Lamentations 3:24",
    marked: "++The LORD is my portion++, saith my soul; ==therefore will I hope in him==.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 239 - Fri Aug 27
  {
    text: "For the word of the LORD is right; and all his works are done in truth.",
    ref: "Psalm 33:4",
    marked: "For ==the word of the LORD is right==; and all his works are done in ((truth)).",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 240 - Sat Aug 28
  {
    text: "This is my comfort in my affliction: for thy word hath quickened me.",
    ref: "Psalm 119:50",
    marked: "This is my ((comfort)) in my affliction: for ==thy word hath quickened me==.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 241 - Sun Aug 29
  {
    text: "I have set the LORD always before me: because he is at my right hand, I shall not be moved.",
    ref: "Psalm 16:8",
    marked: "[[I have set the LORD always before me]]: because he is at my right hand, ==I shall not be moved==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 242 - Mon Aug 30
  {
    text: "I sought the LORD, and he heard me, and delivered me from all my fears.",
    ref: "Psalm 34:4",
    marked: "I ((sought)) the LORD, and he heard me, and ==delivered me from all my fears==.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 243 - Tue Aug 31
  {
    text: "The LORD redeemeth the soul of his servants: and none of them that trust in him shall be desolate.",
    ref: "Psalm 34:22",
    marked: "The LORD ((redeemeth)) the soul of his servants: and ==none of them that trust in him shall be desolate==.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 244 - Wed Sep 1
  {
    voice: "voice/september.m4a",
    text: "If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.",
    ref: "James 1:5",
    marked: "If any of you lack wisdom, [[let him ask of God]], that giveth to all men liberally, and upbraideth not; and ==it shall be given him==.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 245 - Thu Sep 2
  {
    text: "For the LORD giveth wisdom: out of his mouth cometh knowledge and understanding.",
    ref: "Proverbs 2:6",
    marked: "For ++the LORD giveth wisdom++: out of his mouth cometh ((knowledge and understanding)).",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 246 - Fri Sep 3
  {
    text: "Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.",
    ref: "Proverbs 4:7",
    marked: "++Wisdom is the principal thing++; therefore get wisdom: and with all thy getting [[get understanding]].",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 247 - Sat Sep 4
  {
    text: "The fear of the LORD is the beginning of wisdom: a good understanding have all they that do his commandments: his praise endureth for ever.",
    ref: "Psalm 111:10",
    marked: "++The fear of the LORD is the beginning of wisdom++: a good understanding have all they that do his commandments: ((his praise)) endureth for ever.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 248 - Sun Sep 5
  {
    text: "For wisdom is better than rubies; and all the things that may be desired are not to be compared to it.",
    ref: "Proverbs 8:11",
    marked: "For ==wisdom is better than rubies==; and all the things that may be desired are not to be compared to it.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 249 - Mon Sep 6
  {
    text: "And whatsoever ye do, do it heartily, as to the Lord, and not unto men.",
    ref: "Colossians 3:23",
    marked: "And [[whatsoever ye do, do it heartily, as to the Lord]], and not unto men.",
    label: "Labor Day",
    frame: "gold",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 250 - Tue Sep 7
  {
    text: "I will instruct thee and teach thee in the way which thou shalt go: I will guide thee with mine eye.",
    ref: "Psalm 32:8",
    marked: "==I will instruct thee and teach thee in the way which thou shalt go==: I will ((guide)) thee with mine eye.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 251 - Wed Sep 8
  {
    text: "Shew me thy ways, O LORD; teach me thy paths.",
    ref: "Psalm 25:4",
    marked: "[[Shew me thy ways, O LORD]]; teach me thy paths.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 252 - Thu Sep 9
  {
    text: "The meek will he guide in judgment: and the meek will he teach his way.",
    ref: "Psalm 25:9",
    marked: "The ((meek)) will he guide in judgment: and ==the meek will he teach his way==.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 253 - Fri Sep 10
  {
    text: "For this God is our God for ever and ever: he will be our guide even unto death.",
    ref: "Psalm 48:14",
    marked: "For ++this God is our God for ever and ever++: ==he will be our guide== even unto death.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 254 - Sat Sep 11
  {
    text: "Thou shalt guide me with thy counsel, and afterward receive me to glory.",
    ref: "Psalm 73:24",
    marked: "==Thou shalt guide me with thy counsel==, and afterward receive me to ((glory)).",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 255 - Sun Sep 12
  {
    text: "The entrance of thy words giveth light; it giveth understanding unto the simple.",
    ref: "Psalm 119:130",
    marked: "==The entrance of thy words giveth light==; it giveth ((understanding)) unto the simple.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 256 - Mon Sep 13
  {
    text: "Thy word have I hid in mine heart, that I might not sin against thee.",
    ref: "Psalm 119:11",
    marked: "[[Thy word have I hid in mine heart]], ~~that I might not sin against thee~~.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 257 - Tue Sep 14
  {
    text: "Happy is the man that findeth wisdom, and the man that getteth understanding.",
    ref: "Proverbs 3:13",
    marked: "==Happy is the man that findeth wisdom==, and the man that getteth ((understanding)).",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 258 - Wed Sep 15
  {
    text: "A man’s heart deviseth his way: but the LORD directeth his steps.",
    ref: "Proverbs 16:9",
    marked: "A man’s heart ((deviseth)) his way: but ++the LORD directeth his steps++.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 259 - Thu Sep 16
  {
    text: "There are many devices in a man’s heart; nevertheless the counsel of the LORD, that shall stand.",
    ref: "Proverbs 19:21",
    marked: "~~There are many devices~~ in a man’s heart; nevertheless ++the counsel of the LORD, that shall stand++.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 260 - Fri Sep 17
  {
    text: "Train up a child in the way he should go: and when he is old, he will not depart from it.",
    ref: "Proverbs 22:6",
    marked: "[[Train up a child in the way he should go]]: and when he is old, ==he will not depart from it==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 261 - Sat Sep 18
  {
    text: "Through wisdom is an house builded; and by understanding it is established: And by knowledge shall the chambers be filled with all precious and pleasant riches.",
    ref: "Proverbs 24:3-4",
    marked: "<<Through wisdom is an house builded>>; and by understanding it is established: And by knowledge shall the chambers be filled with all ((precious and pleasant riches)).",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 262 - Sun Sep 19
  {
    text: "She looketh well to the ways of her household, and eateth not the bread of idleness.",
    ref: "Proverbs 31:27",
    marked: "==She looketh well to the ways of her household==, and eateth not ~~the bread of idleness~~.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 263 - Mon Sep 20
  {
    text: "To every thing there is a season, and a time to every purpose under the heaven.",
    ref: "Ecclesiastes 3:1",
    marked: "++To every thing there is a season++, and ((a time to every purpose)) under the heaven.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 264 - Tue Sep 21
  {
    text: "He hath made every thing beautiful in his time.",
    ref: "Ecclesiastes 3:11a",
    marked: "++He hath made every thing beautiful in his time++.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 265 - Wed Sep 22
  {
    text: "And thine ears shall hear a word behind thee, saying, This is the way, walk ye in it, when ye turn to the right hand, and when ye turn to the left.",
    ref: "Isaiah 30:21",
    marked: "And thine ears shall hear ((a word behind thee)), saying, ==This is the way, walk ye in it==, when ye turn to the right hand, and when ye turn to the left.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 266 - Thu Sep 23
  {
    text: "Then spake Jesus again unto them, saying, I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.",
    ref: "John 8:12",
    marked: "Then spake Jesus again unto them, saying, ++I am the light of the world++: he that followeth me shall not walk in darkness, but ==shall have the light of life==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 267 - Fri Sep 24
  {
    text: "Jesus saith unto him, I am the way, the truth, and the life: no man cometh unto the Father, but by me.",
    ref: "John 14:6",
    marked: "Jesus saith unto him, ++I am the way, the truth, and the life++: no man cometh unto ((the Father)), but by me.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 268 - Sat Sep 25
  {
    text: "Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you.",
    ref: "Matthew 7:7",
    marked: "<<Ask, and it shall be given you; seek, and ye shall find; knock, and it shall be opened unto you>>.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 269 - Sun Sep 26
  {
    text: "Let your light so shine before men, that they may see your good works, and glorify your Father which is in heaven.",
    ref: "Matthew 5:16",
    marked: "[[Let your light so shine before men]], that they may see your good works, and ((glorify your Father)) which is in heaven.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 270 - Mon Sep 27
  {
    text: "O the depth of the riches both of the wisdom and knowledge of God! how unsearchable are his judgments, and his ways past finding out!",
    ref: "Romans 11:33",
    marked: "O ((the depth of the riches)) both of the wisdom and knowledge of God! __how unsearchable are his judgments__, and his ways past finding out!",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 271 - Tue Sep 28
  {
    text: "In whom are hid all the treasures of wisdom and knowledge.",
    ref: "Colossians 2:3",
    marked: "In whom are hid ==all the treasures of wisdom and knowledge==.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 272 - Wed Sep 29
  {
    text: "But the wisdom that is from above is first pure, then peaceable, gentle, and easy to be intreated, full of mercy and good fruits, without partiality, and without hypocrisy.",
    ref: "James 3:17",
    marked: "But the ((wisdom)) that is from above is <<first pure, then peaceable, gentle, and easy to be intreated>>, ==full of mercy and good fruits==, without partiality, and without hypocrisy.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 273 - Thu Sep 30
  {
    text: "So teach us to number our days, that we may apply our hearts unto wisdom.",
    ref: "Psalm 90:12",
    marked: "So [[teach us to number our days]], that we may apply our hearts unto ((wisdom)).",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 274 - Fri Oct 1
  {
    voice: "voice/october.m4a",
    text: "For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: Not of works, lest any man should boast.",
    ref: "Ephesians 2:8-9",
    marked: "For ++by grace are ye saved through faith++; and that not of yourselves: ==it is the gift of God==: Not of works, ~~lest any man should boast~~.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 275 - Sat Oct 2
  {
    text: "And God is able to make all grace abound toward you; that ye, always having all sufficiency in all things, may abound to every good work.",
    ref: "2 Corinthians 9:8",
    marked: "And ==God is able to make all grace abound toward you==; that ye, always having all ((sufficiency)) in all things, may abound to every good work.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 276 - Sun Oct 3
  {
    text: "Let us therefore come boldly unto the throne of grace, that we may obtain mercy, and find grace to help in time of need.",
    ref: "Hebrews 4:16",
    marked: "Let us therefore [[come boldly unto the throne of grace]], that we may obtain mercy, and ==find grace to help in time of need==.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 277 - Mon Oct 4
  {
    text: "Being justified freely by his grace through the redemption that is in Christ Jesus.",
    ref: "Romans 3:24",
    marked: "Being ==justified freely by his grace== through the ((redemption)) that is in Christ Jesus.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 278 - Tue Oct 5
  {
    text: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.",
    ref: "Romans 5:8",
    marked: "But God ((commendeth)) his love toward us, in that, ++while we were yet sinners, Christ died for us++.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 279 - Wed Oct 6
  {
    text: "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit.",
    ref: "Romans 8:1",
    marked: "++There is therefore now no condemnation++ to them which are ((in Christ Jesus)), who walk not after the flesh, but after the Spirit.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 280 - Thu Oct 7
  {
    text: "For sin shall not have dominion over you: for ye are not under the law, but under grace.",
    ref: "Romans 6:14",
    marked: "For ==sin shall not have dominion over you==: for ye are not under the law, but under ((grace)).",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 281 - Fri Oct 8
  {
    text: "And of his fulness have all we received, and grace for grace.",
    ref: "John 1:16",
    marked: "And of his ((fulness)) have all we received, and ==grace for grace==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 282 - Sat Oct 9
  {
    text: "The LORD is merciful and gracious, slow to anger, and plenteous in mercy.",
    ref: "Psalm 103:8",
    marked: "__The LORD is merciful and gracious__, slow to anger, and ((plenteous in mercy)).",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 283 - Sun Oct 10
  {
    text: "As far as the east is from the west, so far hath he removed our transgressions from us.",
    ref: "Psalm 103:12",
    marked: "As far as the east is from the west, ++so far hath he removed our transgressions from us++.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 284 - Mon Oct 11
  {
    text: "Like as a father pitieth his children, so the LORD pitieth them that fear him.",
    ref: "Psalm 103:13",
    marked: "Like as ((a father)) pitieth his children, ==so the LORD pitieth them that fear him==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 285 - Tue Oct 12
  {
    text: "Have mercy upon me, O God, according to thy lovingkindness: according unto the multitude of thy tender mercies blot out my transgressions.",
    ref: "Psalm 51:1",
    marked: "[[Have mercy upon me, O God]], according to thy lovingkindness: according unto the multitude of thy ((tender mercies)) ~~blot out my transgressions~~.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 286 - Wed Oct 13
  {
    text: "Mercy and truth are met together; righteousness and peace have kissed each other.",
    ref: "Psalm 85:10",
    marked: "<<Mercy and truth are met together; righteousness and peace have kissed each other>>.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 287 - Thu Oct 14
  {
    text: "Let, I pray thee, thy merciful kindness be for my comfort, according to thy word unto thy servant.",
    ref: "Psalm 119:76",
    marked: "Let, I pray thee, thy ((merciful kindness)) __be for my comfort__, according to thy word unto thy servant.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 288 - Fri Oct 15
  {
    text: "Remember, O LORD, thy tender mercies and thy lovingkindnesses; for they have been ever of old.",
    ref: "Psalm 25:6",
    marked: "[[Remember, O LORD, thy tender mercies]] and thy lovingkindnesses; for they have been ((ever of old)).",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 289 - Sat Oct 16
  {
    text: "Be merciful unto me, O God, be merciful unto me: for my soul trusteth in thee: yea, in the shadow of thy wings will I make my refuge, until these calamities be overpast.",
    ref: "Psalm 57:1",
    marked: "Be merciful unto me, O God, be merciful unto me: for __my soul trusteth in thee__: yea, ==in the shadow of thy wings will I make my refuge==, ~~until these calamities be overpast~~.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 290 - Sun Oct 17
  {
    text: "Who is a God like unto thee, that pardoneth iniquity, and passeth by the transgression of the remnant of his heritage? he retaineth not his anger for ever, because he delighteth in mercy.",
    ref: "Micah 7:18",
    marked: "Who is a God like unto thee, that ((pardoneth iniquity)), and passeth by the transgression of the remnant of his heritage? he retaineth not his anger for ever, because ++he delighteth in mercy++.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 291 - Mon Oct 18
  {
    text: "He hath shewed thee, O man, what is good; and what doth the LORD require of thee, but to do justly, and to love mercy, and to walk humbly with thy God?",
    ref: "Micah 6:8",
    marked: "He hath shewed thee, O man, what is good; and ++what doth the LORD require of thee++, but <<to do justly, and to love mercy, and to walk humbly with thy God>>?",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 292 - Tue Oct 19
  {
    text: "Come now, and let us reason together, saith the LORD: though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.",
    ref: "Isaiah 1:18",
    marked: "[[Come now, and let us reason together]], saith the LORD: ~~though your sins be as scarlet~~, ==they shall be as white as snow==; though they be red like crimson, they shall be as wool.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 293 - Wed Oct 20
  {
    text: "But though he cause grief, yet will he have compassion according to the multitude of his mercies.",
    ref: "Lamentations 3:32",
    marked: "But ~~though he cause grief~~, ==yet will he have compassion== according to the multitude of his mercies.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 294 - Thu Oct 21
  {
    text: "And the LORD passed by before him, and proclaimed, The LORD, The LORD God, merciful and gracious, longsuffering, and abundant in goodness and truth.",
    ref: "Exodus 34:6",
    marked: "And the LORD passed by before him, and proclaimed, The LORD, The LORD God, <<merciful and gracious, longsuffering, and abundant in goodness and truth>>.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 295 - Fri Oct 22
  {
    text: "Gracious is the LORD, and righteous; yea, our God is merciful.",
    ref: "Psalm 116:5",
    marked: "((Gracious)) is the LORD, and righteous; yea, ++our God is merciful++.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 296 - Sat Oct 23
  {
    text: "He hath made his wonderful works to be remembered: the LORD is gracious and full of compassion.",
    ref: "Psalm 111:4",
    marked: "He hath made his ((wonderful works)) to be remembered: ==the LORD is gracious and full of compassion==.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 297 - Sun Oct 24
  {
    text: "The LORD is good to all: and his tender mercies are over all his works.",
    ref: "Psalm 145:9",
    marked: "++The LORD is good to all++: and ==his tender mercies are over all his works==.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 298 - Mon Oct 25
  {
    text: "But the God of all grace, who hath called us unto his eternal glory by Christ Jesus, after that ye have suffered a while, make you perfect, stablish, strengthen, settle you.",
    ref: "1 Peter 5:10",
    marked: "But ((the God of all grace)), who hath called us unto his eternal glory by Christ Jesus, ~~after that ye have suffered a while~~, <<make you perfect, stablish, strengthen, settle you>>.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 299 - Tue Oct 26
  {
    text: "But grow in grace, and in the knowledge of our Lord and Saviour Jesus Christ.",
    ref: "2 Peter 3:18a",
    marked: "But [[grow in grace]], and in the ((knowledge)) of our Lord and Saviour Jesus Christ.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 300 - Wed Oct 27
  {
    text: "For the grace of God that bringeth salvation hath appeared to all men.",
    ref: "Titus 2:11",
    marked: "For ==the grace of God that bringeth salvation== hath appeared to ((all men)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 301 - Thu Oct 28
  {
    text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.",
    ref: "Philippians 4:19",
    marked: "But ==my God shall supply all your need== according to his ((riches in glory)) by Christ Jesus.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 302 - Fri Oct 29
  {
    text: "In whom we have redemption through his blood, the forgiveness of sins, according to the riches of his grace.",
    ref: "Ephesians 1:7",
    marked: "In whom we have ((redemption)) through his blood, ==the forgiveness of sins==, according to the riches of his grace.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 303 - Sat Oct 30
  {
    text: "If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.",
    ref: "1 John 1:9",
    marked: "[[If we confess our sins]], ==he is faithful and just to forgive us our sins==, and to ((cleanse)) us from all unrighteousness.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 304 - Sun Oct 31
  {
    text: "Mercy unto you, and peace, and love, be multiplied.",
    ref: "Jude 1:2",
    marked: "<<Mercy unto you, and peace, and love>>, be multiplied.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 305 - Mon Nov 1
  {
    voice: "voice/november.m4a",
    text: "It is a good thing to give thanks unto the LORD, and to sing praises unto thy name, O most High.",
    ref: "Psalm 92:1",
    marked: "It is ((a good thing)) [[to give thanks unto the LORD]], and to sing praises unto thy name, O most High.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 306 - Tue Nov 2
  {
    text: "In every thing give thanks: for this is the will of God in Christ Jesus concerning you.",
    ref: "1 Thessalonians 5:18",
    marked: "[[In every thing give thanks]]: for ++this is the will of God++ in Christ Jesus concerning you.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 307 - Wed Nov 3
  {
    text: "And whatsoever ye do in word or deed, do all in the name of the Lord Jesus, giving thanks to God and the Father by him.",
    ref: "Colossians 3:17",
    marked: "And ((whatsoever)) ye do in word or deed, [[do all in the name of the Lord Jesus]], __giving thanks to God__ and the Father by him.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 308 - Thu Nov 4
  {
    text: "Let us come before his presence with thanksgiving, and make a joyful noise unto him with psalms.",
    ref: "Psalm 95:2",
    marked: "Let us [[come before his presence with thanksgiving]], and make a ((joyful noise)) unto him with psalms.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 309 - Fri Nov 5
  {
    text: "O give thanks unto the LORD; call upon his name: make known his deeds among the people.",
    ref: "Psalm 105:1",
    marked: "[[O give thanks unto the LORD]]; ((call upon his name)): make known his deeds among the people.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 310 - Sat Nov 6
  {
    text: "What shall I render unto the LORD for all his benefits toward me?",
    ref: "Psalm 116:12",
    marked: "__What shall I render unto the LORD__ for all his ((benefits)) toward me?",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 311 - Sun Nov 7
  {
    text: "Bless the LORD, O my soul, and forget not all his benefits.",
    ref: "Psalm 103:2",
    marked: "[[Bless the LORD, O my soul]], and ~~forget not all his benefits~~.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 312 - Mon Nov 8
  {
    text: "I will praise thee, O LORD, with my whole heart; I will shew forth all thy marvellous works.",
    ref: "Psalm 9:1",
    marked: "__I will praise thee, O LORD, with my whole heart__; I will shew forth all thy ((marvellous works)).",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 313 - Tue Nov 9
  {
    text: "To the end that my glory may sing praise to thee, and not be silent. O LORD my God, I will give thanks unto thee for ever.",
    ref: "Psalm 30:12",
    marked: "To the end that my glory may sing praise to thee, and ((not be silent)). O LORD my God, ==I will give thanks unto thee for ever==.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 314 - Wed Nov 10
  {
    text: "I will bless the LORD at all times: his praise shall continually be in my mouth.",
    ref: "Psalm 34:1",
    marked: "__I will bless the LORD at all times__: his praise shall ((continually)) be in my mouth.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 315 - Thu Nov 11
  {
    text: "I will give thee thanks in the great congregation: I will praise thee among much people.",
    ref: "Psalm 35:18",
    marked: "__I will give thee thanks in the great congregation__: I will praise thee among much people.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 316 - Fri Nov 12
  {
    text: "Offer unto God thanksgiving; and pay thy vows unto the most High.",
    ref: "Psalm 50:14",
    marked: "[[Offer unto God thanksgiving]]; and pay thy ((vows)) unto the most High.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 317 - Sat Nov 13
  {
    text: "I will praise the name of God with a song, and will magnify him with thanksgiving.",
    ref: "Psalm 69:30",
    marked: "__I will praise the name of God with a song__, and will magnify him with ((thanksgiving)).",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 318 - Sun Nov 14
  {
    text: "Unto thee, O God, do we give thanks, unto thee do we give thanks: for that thy name is near thy wondrous works declare.",
    ref: "Psalm 75:1",
    marked: "Unto thee, O God, do we give thanks, ++unto thee do we give thanks++: for that ((thy name is near)) thy wondrous works declare.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 319 - Mon Nov 15
  {
    text: "I will praise thee, O Lord my God, with all my heart: and I will glorify thy name for evermore.",
    ref: "Psalm 86:12",
    marked: "__I will praise thee, O Lord my God, with all my heart__: and I will glorify thy name ((for evermore)).",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 320 - Tue Nov 16
  {
    text: "Sing unto the LORD, bless his name; shew forth his salvation from day to day.",
    ref: "Psalm 96:2",
    marked: "[[Sing unto the LORD]], bless his name; shew forth his salvation ((from day to day)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 321 - Wed Nov 17
  {
    text: "I will praise thee with my whole heart: before the gods will I sing praise unto thee.",
    ref: "Psalm 138:1",
    marked: "__I will praise thee with my whole heart__: before the gods will I sing praise unto thee.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 322 - Thu Nov 18
  {
    text: "Every day will I bless thee; and I will praise thy name for ever and ever.",
    ref: "Psalm 145:2",
    marked: "++Every day will I bless thee++; and I will praise thy name ((for ever and ever)).",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 323 - Fri Nov 19
  {
    text: "Sing unto the LORD with thanksgiving; sing praise upon the harp unto our God.",
    ref: "Psalm 147:7",
    marked: "[[Sing unto the LORD with thanksgiving]]; sing praise upon the harp unto our God.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 324 - Sat Nov 20
  {
    text: "Let every thing that hath breath praise the LORD. Praise ye the LORD.",
    ref: "Psalm 150:6",
    marked: "++Let every thing that hath breath praise the LORD++. Praise ye the LORD.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 325 - Sun Nov 21
  {
    text: "And in that day shall ye say, Praise the LORD, call upon his name, declare his doings among the people, make mention that his name is exalted.",
    ref: "Isaiah 12:4",
    marked: "And in that day shall ye say, Praise the LORD, [[call upon his name]], <<declare his doings among the people>>, make mention that his name is ((exalted)).",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 326 - Mon Nov 22
  {
    text: "I thank my God upon every remembrance of you.",
    ref: "Philippians 1:3",
    marked: "==I thank my God upon every remembrance of you==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 327 - Tue Nov 23
  {
    text: "Giving thanks always for all things unto God and the Father in the name of our Lord Jesus Christ.",
    ref: "Ephesians 5:20",
    marked: "[[Giving thanks always for all things]] unto God and the Father in the name of our Lord Jesus Christ.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 328 - Wed Nov 24
  {
    text: "Thanks be unto God for his unspeakable gift.",
    ref: "2 Corinthians 9:15",
    marked: "++Thanks be unto God for his unspeakable gift++.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 329 - Thu Nov 25
  {
    text: "Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.",
    ref: "Psalm 100:4",
    marked: "[[Enter into his gates with thanksgiving]], and into his courts with praise: ((be thankful)) unto him, and bless his name.",
    label: "Happy Thanksgiving",
    frame: "gold",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 330 - Fri Nov 26
  {
    text: "Wherefore we receiving a kingdom which cannot be moved, let us have grace, whereby we may serve God acceptably with reverence and godly fear.",
    ref: "Hebrews 12:28",
    marked: "Wherefore we receiving ==a kingdom which cannot be moved==, let us have grace, whereby we may serve God acceptably with ((reverence)) and godly fear.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 331 - Sat Nov 27
  {
    text: "Every good gift and every perfect gift is from above, and cometh down from the Father of lights, with whom is no variableness, neither shadow of turning.",
    ref: "James 1:17",
    marked: "++Every good gift and every perfect gift is from above++, and cometh down from the Father of lights, with whom is ((no variableness)), neither shadow of turning.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 332 - Sun Nov 28
  {
    text: "When thou hast eaten and art full, then thou shalt bless the LORD thy God for the good land which he hath given thee.",
    ref: "Deuteronomy 8:10",
    marked: "When thou hast eaten and art full, then [[thou shalt bless the LORD thy God]] for ((the good land)) which he hath given thee.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 333 - Mon Nov 29
  {
    text: "Come and hear, all ye that fear God, and I will declare what he hath done for my soul.",
    ref: "Psalm 66:16",
    marked: "[[Come and hear]], all ye that fear God, and __I will declare what he hath done for my soul__.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 334 - Tue Nov 30
  {
    text: "Thou art my God, and I will praise thee: thou art my God, I will exalt thee.",
    ref: "Psalm 118:28",
    marked: "++Thou art my God++, and I will praise thee: thou art my God, I will ((exalt)) thee.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 335 - Wed Dec 1
  {
    voice: "voice/december.m4a",
    text: "Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.",
    ref: "Matthew 1:23",
    marked: "Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name ((Emmanuel)), which being interpreted is, ++God with us++{*}.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 336 - Thu Dec 2
  {
    text: "And the light shineth in darkness; and the darkness comprehended it not.",
    ref: "John 1:5",
    marked: "And ++the light shineth in darkness++; and ~~the darkness comprehended it not~~.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 337 - Fri Dec 3
  {
    text: "In him was life; and the life was the light of men.",
    ref: "John 1:4",
    marked: "In him was ((life)); and ==the life was the light of men==.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 338 - Sat Dec 4
  {
    text: "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
    ref: "John 1:14",
    marked: "And ++the Word was made flesh, and dwelt among us++, (and we beheld his glory, the glory as of the only begotten of the Father,) ((full of grace and truth)).",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 339 - Sun Dec 5
  {
    text: "Comfort ye, comfort ye my people, saith your God.",
    ref: "Isaiah 40:1",
    marked: "[[Comfort ye, comfort ye my people]], saith your God.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 340 - Mon Dec 6
  {
    text: "Therefore the Lord himself shall give you a sign; Behold, a virgin shall conceive, and bear a son, and shall call his name Immanuel.",
    ref: "Isaiah 7:14",
    marked: "Therefore the Lord himself shall give you ((a sign)); Behold, a virgin shall conceive, and bear a son, and ==shall call his name Immanuel==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 341 - Tue Dec 7
  {
    text: "For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.",
    ref: "Isaiah 9:6",
    marked: "For ++unto us a child is born, unto us a son is given++: and the government shall be upon his shoulder: and his name shall be called <<Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace>>.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 342 - Wed Dec 8
  {
    text: "The people that walked in darkness have seen a great light: they that dwell in the land of the shadow of death, upon them hath the light shined.",
    ref: "Isaiah 9:2",
    marked: "~~The people that walked in darkness~~ ==have seen a great light==: they that dwell in the land of the shadow of death, upon them hath the light shined.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 343 - Thu Dec 9
  {
    text: "And Mary said, My soul doth magnify the Lord, And my spirit hath rejoiced in God my Saviour.",
    ref: "Luke 1:46-47",
    marked: "And Mary said, __My soul doth magnify the Lord__, And ==my spirit hath rejoiced in God my Saviour==.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 344 - Fri Dec 10
  {
    text: "And the angel said unto her, Fear not, Mary: for thou hast found favour with God.",
    ref: "Luke 1:30",
    marked: "And the angel said unto her, ~~Fear not, Mary~~: for ==thou hast found favour with God==.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 345 - Sat Dec 11
  {
    text: "For with God nothing shall be impossible.",
    ref: "Luke 1:37",
    marked: "For ++with God nothing shall be impossible++.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 346 - Sun Dec 12
  {
    text: "And blessed is she that believed: for there shall be a performance of those things which were told her from the Lord.",
    ref: "Luke 1:45",
    marked: "And ==blessed is she that believed==: for there shall be a ((performance)) of those things which were told her from the Lord.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 347 - Mon Dec 13
  {
    text: "But Mary kept all these things, and pondered them in her heart.",
    ref: "Luke 2:19",
    marked: "But __Mary kept all these things__, and ((pondered)) them in her heart.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 348 - Tue Dec 14
  {
    text: "And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger; because there was no room for them in the inn.",
    ref: "Luke 2:7",
    marked: "And she brought forth her firstborn son, and wrapped him in ((swaddling clothes)), and __laid him in a manger__; because ~~there was no room for them in the inn~~.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 349 - Wed Dec 15
  {
    text: "Glory to God in the highest, and on earth peace, good will toward men.",
    ref: "Luke 2:14",
    marked: "++Glory to God in the highest++, and ==on earth peace, good will toward men==.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 350 - Thu Dec 16
  {
    text: "Casting all your care upon him; for he careth for you.",
    ref: "1 Peter 5:7",
    marked: "[[Casting all your care upon him]]; ==for he careth for you==.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 351 - Fri Dec 17
  {
    text: "Light is sown for the righteous, and gladness for the upright in heart.",
    ref: "Psalm 97:11",
    marked: "==Light is sown for the righteous==, and ((gladness)) for the upright in heart.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 352 - Sat Dec 18
  {
    text: "For with thee is the fountain of life: in thy light shall we see light.",
    ref: "Psalm 36:9",
    marked: "For with thee is the ((fountain of life)): ==in thy light shall we see light==.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 353 - Sun Dec 19
  {
    text: "O send out thy light and thy truth: let them lead me; let them bring me unto thy holy hill, and to thy tabernacles.",
    ref: "Psalm 43:3",
    marked: "[[O send out thy light and thy truth]]: __let them lead me__; let them bring me unto thy holy hill, and to thy tabernacles.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 354 - Mon Dec 20
  {
    text: "There be many that say, Who will shew us any good? LORD, lift thou up the light of thy countenance upon us.",
    ref: "Psalm 4:6",
    marked: "There be many that say, ~~Who will shew us any good~~? LORD, ==lift thou up the light of thy countenance upon us==.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 355 - Tue Dec 21
  {
    text: "Turn us again, O God, and cause thy face to shine; and we shall be saved.",
    ref: "Psalm 80:3",
    marked: "[[Turn us again, O God]], and cause thy face to shine; and ==we shall be saved==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 356 - Wed Dec 22
  {
    text: "Arise, shine; for thy light is come, and the glory of the LORD is risen upon thee.",
    ref: "Isaiah 60:1",
    marked: "[[Arise, shine]]; for ==thy light is come==, and the glory of the LORD is risen upon thee.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 357 - Thu Dec 23
  {
    text: "Ye are the light of the world. A city that is set on an hill cannot be hid.",
    ref: "Matthew 5:14",
    marked: "++Ye are the light of the world++. A city that is set on an hill ((cannot be hid)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 358 - Fri Dec 24
  {
    text: "Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in.",
    ref: "Psalm 24:7",
    marked: "[[Lift up your heads]], O ye gates; and be ye lift up, ye everlasting doors; and ((the King of glory)) shall come in.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 359 - Sat Dec 25
  {
    text: "And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
    ref: "Luke 2:10-11",
    marked: "And the angel said unto them, ~~Fear not~~: for, behold, I bring you ==good tidings of great joy==, which shall be to all people. For ++unto you is born this day++ in the city of David ((a Saviour)), which is Christ the Lord.",
    label: "Merry Christmas",
    frame: "gold",
    bg: "bg_christmas.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 360 - Sun Dec 26
  {
    text: "And the shepherds returned, glorifying and praising God for all the things that they had heard and seen, as it was told unto them.",
    ref: "Luke 2:20",
    marked: "And the shepherds returned, ((glorifying and praising God)) for all the things that they had heard and seen, __as it was told unto them__.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 361 - Mon Dec 27
  {
    text: "And Jesus increased in wisdom and stature, and in favour with God and man.",
    ref: "Luke 2:52",
    marked: "And Jesus increased <<in wisdom and stature, and in favour with God and man>>.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 362 - Tue Dec 28
  {
    text: "O sing unto the LORD a new song; for he hath done marvellous things: his right hand, and his holy arm, hath gotten him the victory.",
    ref: "Psalm 98:1",
    marked: "[[O sing unto the LORD a new song]]; for he hath done ((marvellous things)): his right hand, and his holy arm, ==hath gotten him the victory==.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 363 - Wed Dec 29
  {
    text: "Bless the LORD, O my soul: and all that is within me, bless his holy name.",
    ref: "Psalm 103:1",
    marked: "[[Bless the LORD, O my soul]]: and all that is within me, bless ((his holy name)).",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 364 - Thu Dec 30
  {
    text: "The LORD shall increase you more and more, you and your children. Ye are blessed of the LORD which made heaven and earth.",
    ref: "Psalm 115:14-15",
    marked: "==The LORD shall increase you more and more==, ((you and your children)). ++Ye are blessed of the LORD++ which made heaven and earth.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 365 - Fri Dec 31
  {
    text: "The grace of the Lord Jesus Christ, and the love of God, and the communion of the Holy Ghost, be with you all. Amen.",
    ref: "2 Corinthians 13:14",
    marked: "<<The grace of the Lord Jesus Christ, and the love of God, and the communion of the Holy Ghost>>, ==be with you all==. Amen.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
];
