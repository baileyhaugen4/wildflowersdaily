// ---------------------------------------------------------------
// DAYS: one entry per day, in order. Entry 1 shows on START_DATE.
//   text  - Berean Standard Bible (BSB) verse, exact wording (public domain)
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
    text: "He does not fear bad news; his heart is steadfast, trusting in the LORD.",
    ref: "Psalm 112:7",
    marked: "~~He does not fear bad news~~; ==his heart is steadfast, trusting in the LORD==.",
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
    text: "When they saw the star, they rejoiced with great delight.",
    ref: "Matthew 2:10",
    marked: "When they saw ((the star)), ==they rejoiced with great delight==.",
    bg: "bg_christmas.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 3 - Sun Jan 3
  {
    text: "Consider how the lilies grow: They do not labor or spin. Yet I tell you, not even Solomon in all his glory was adorned like one of these.",
    ref: "Luke 12:27",
    marked: "((Consider)) how the lilies grow: They do not labor or spin. Yet I tell you, ==not even Solomon in all his glory was adorned like one of these==.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 4 - Mon Jan 4
  {
    text: "I have been crucified with Christ, and I no longer live, but Christ lives in me. The life I live in the body, I live by faith in the Son of God, who loved me and gave Himself up for me.",
    ref: "Galatians 2:20",
    marked: "I have been ((crucified with Christ)), and I no longer live, but ==Christ lives in me==. The life I live in the body, I live by faith in the Son of God, ++who loved me and gave Himself up for me++.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 5 - Tue Jan 5
  {
    text: "Trust in the LORD with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He will make your paths straight.",
    ref: "Proverbs 3:5-6",
    marked: "[[Trust in the LORD with all your heart]], and ~~lean not on your own understanding~~; in all your ways acknowledge Him, and ==He will make your paths straight==.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 6 - Wed Jan 6
  {
    text: "Strength and honor are her clothing, and she can laugh at the days to come.",
    ref: "Proverbs 31:25",
    marked: "((Strength)) and ((honor)) are her clothing, and ==she can laugh at the days to come==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 7 - Thu Jan 7
  {
    text: "And who knows if perhaps you have come to the kingdom for such a time as this?",
    ref: "Esther 4:14b",
    marked: "And who knows if perhaps you have come to the kingdom ++for such a time as this++?",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 8 - Fri Jan 8
  {
    text: "Behold, I am about to do something new; even now it is coming. Do you not see it? Indeed, I will make a way in the wilderness and streams in the desert.",
    ref: "Isaiah 43:19",
    marked: "Behold, ==I am about to do something new==; even now it is coming. Do you not see it? Indeed, __I will make a way in the wilderness and streams in the desert__.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 9 - Sat Jan 9
  {
    text: "Let me hear Your loving devotion in the morning, for I have put my trust in You. Teach me the way I should walk, for to You I lift up my soul.",
    ref: "Psalm 143:8",
    marked: "__Let me hear Your loving devotion in the morning__, for I have put my ((trust)) in You. Teach me the way I should walk, for to You I lift up my soul.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 10 - Sun Jan 10
  {
    text: "God is within her; she will not be moved. God will help her when morning dawns.",
    ref: "Psalm 46:5",
    marked: "God is within her; ==she will not be moved==. __God will help her when morning dawns__.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 11 - Mon Jan 11
  {
    text: "being confident of this, that He who began a good work in you will carry it on to completion until the day of Christ Jesus.",
    ref: "Philippians 1:6",
    marked: "being ((confident)) of this, that ==He who began a good work in you will carry it on to completion== until the day of Christ Jesus.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 12 - Tue Jan 12
  {
    text: "Have I not commanded you to be strong and courageous? Do not be afraid; do not be discouraged, for the LORD your God is with you wherever you go.",
    ref: "Joshua 1:9",
    marked: "Have I not commanded you to [[be strong and courageous]]? ~~Do not be afraid; do not be discouraged~~, for ==the LORD your God is with you wherever you go==.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 13 - Wed Jan 13
  {
    text: "This is the day that the LORD has made; we will rejoice and be glad in it.",
    ref: "Psalm 118:24",
    marked: "++This is the day that the LORD has made++; __we will rejoice and be glad in it__.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 14 - Thu Jan 14
  {
    text: "But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles; they will run and not grow weary, they will walk and not faint.",
    ref: "Isaiah 40:31",
    marked: "But those who ((wait)) upon the LORD ==will renew their strength==; they will mount up with wings like eagles; <<they will run and not grow weary, they will walk and not faint>>.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 15 - Fri Jan 15
  {
    text: "But seek first the kingdom of God and His righteousness, and all these things will be added unto you.",
    ref: "Matthew 6:33",
    marked: "But [[seek first the kingdom of God]] and His righteousness, and ==all these things will be added unto you==.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 16 - Sat Jan 16
  {
    text: "Set your minds on things above, not on earthly things.",
    ref: "Colossians 3:2",
    marked: "[[Set your minds on things above]], ~~not on earthly things~~.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 17 - Sun Jan 17
  {
    text: "Be strong and courageous; do not be afraid or terrified of them, for it is the LORD your God who goes with you; He will never leave you nor forsake you.",
    ref: "Deuteronomy 31:6",
    marked: "[[Be strong and courageous]]; ~~do not be afraid or terrified of them~~, for it is the LORD your God who goes with you; ==He will never leave you nor forsake you==.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 18 - Mon Jan 18
  {
    text: "I lift up my eyes to the hills. From where does my help come? My help comes from the LORD, the Maker of heaven and earth.",
    ref: "Psalm 121:1-2",
    marked: "__I lift up my eyes to the hills__. From where does my help come? ==My help comes from the LORD==, the Maker of heaven and earth.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 19 - Tue Jan 19
  {
    text: "Do not fear, for I am with you; do not be afraid, for I am your God. I will strengthen you; I will surely help you; I will uphold you with My righteous right hand.",
    ref: "Isaiah 41:10",
    marked: "~~Do not fear~~, for ==I am with you==; do not be afraid, for I am your God. I will strengthen you; I will surely help you; ++I will uphold you with My righteous right hand++.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 20 - Wed Jan 20
  {
    text: "Your word is a lamp to my feet and a light to my path.",
    ref: "Psalm 119:105",
    marked: "==Your word is a lamp to my feet== and a ((light)) to my path.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 21 - Thu Jan 21
  {
    text: "Now may the God of hope fill you with all joy and peace as you believe in Him, so that you may overflow with hope by the power of the Holy Spirit.",
    ref: "Romans 15:13",
    marked: "Now may the ((God of hope)) __fill you with all joy and peace as you believe in Him__, ==so that you may overflow with hope== by the power of the Holy Spirit.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 22 - Fri Jan 22
  {
    text: "The LORD your God is among you; He is mighty to save. He will rejoice over you with gladness; He will quiet you with His love; He will rejoice over you with singing.",
    ref: "Zephaniah 3:17",
    marked: "The LORD your God is among you; He is ((mighty to save)). ==He will rejoice over you with gladness==; He will quiet you with His love; ++He will rejoice over you with singing++.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 23 - Sat Jan 23
  {
    text: "So we fix our eyes not on what is seen, but on what is unseen. For what is seen is temporary, but what is unseen is eternal.",
    ref: "2 Corinthians 4:18",
    marked: "So [[we fix our eyes not on what is seen]], but on what is unseen. For what is seen is temporary, but ++what is unseen is eternal++.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 24 - Sun Jan 24
  {
    text: "For now the winter is past; the rain is over and gone. The flowers have appeared in the countryside; the season of singing has come.",
    ref: "Song of Solomon 2:11-12a",
    marked: "For now ==the winter is past==; the rain is over and gone. ((The flowers)) have appeared in the countryside; the season of singing has come.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 25 - Mon Jan 25
  {
    text: "Behold, I make all things new.",
    ref: "Revelation 21:5b",
    marked: "Behold, ++I make all things new++{*}.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 26 - Tue Jan 26
  {
    text: "Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.",
    ref: "Philippians 4:6-7",
    marked: "~~Be anxious for nothing~~, but in everything, by ((prayer)) and petition, with thanksgiving, [[present your requests to God]]. And ==the peace of God, which surpasses all understanding, will guard your hearts and your minds== in Christ Jesus.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 27 - Wed Jan 27
  {
    text: "The LORD is my light and my salvation—whom shall I fear? The LORD is the stronghold of my life—whom shall I dread?",
    ref: "Psalm 27:1",
    marked: "==The LORD is my light and my salvation==—~~whom shall I fear~~? __The LORD is the stronghold of my life__—whom shall I dread?",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 28 - Thu Jan 28
  {
    text: "Commit your works to the LORD and your plans will be achieved.",
    ref: "Proverbs 16:3",
    marked: "[[Commit your works to the LORD]] and ==your plans will be achieved==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 29 - Fri Jan 29
  {
    text: "Weeping may stay the night, but joy comes in the morning.",
    ref: "Psalm 30:5b",
    marked: "~~Weeping may stay the night~~, but ==joy comes in the morning==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 30 - Sat Jan 30
  {
    text: "Finally, brothers, whatever is true, whatever is honorable, whatever is right, whatever is pure, whatever is lovely, whatever is admirable—if anything is excellent or praiseworthy—think on these things.",
    ref: "Philippians 4:8",
    marked: "Finally, brothers, <<whatever is true, whatever is honorable, whatever is right, whatever is pure, whatever is lovely, whatever is admirable>>—if anything is excellent or praiseworthy—[[think on these things]].",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 31 - Sun Jan 31
  {
    text: "‘May the LORD bless you and keep you; may the LORD cause His face to shine upon you and be gracious to you; may the LORD lift up His countenance toward you and give you peace.’",
    ref: "Numbers 6:24-26",
    marked: "‘<<May the LORD bless you and keep you>>; may the LORD cause ((His face)) to shine upon you and be gracious to you; may the LORD lift up His countenance toward you and ==give you peace==.’",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 32 - Mon Feb 1
  {
    voice: "voice/february.m4a",
    text: "We love because He first loved us.",
    ref: "1 John 4:19",
    marked: "We love because ++He first loved us++.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 33 - Tue Feb 2
  {
    text: "I have loved you with an everlasting love; therefore I have drawn you with loving devotion.",
    ref: "Jeremiah 31:3b",
    marked: "==I have loved you with an everlasting love==; therefore I have drawn you with ((loving devotion)).",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 34 - Wed Feb 3
  {
    text: "This is how God’s love was revealed among us: God sent His one and only Son into the world, so that we might live through Him.",
    ref: "1 John 4:9",
    marked: "__This is how God’s love was revealed among us__: God sent His one and only Son into the world, ==so that we might live through Him==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 35 - Thu Feb 4
  {
    text: "How precious is Your loving devotion, O God, that the children of men take refuge in the shadow of Your wings!",
    ref: "Psalm 36:7",
    marked: "How precious is Your ((loving devotion)), O God, that the children of men ==take refuge in the shadow of Your wings==!",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 36 - Fri Feb 5
  {
    text: "Mighty waters cannot quench love; rivers cannot sweep it away.",
    ref: "Song of Solomon 8:7a",
    marked: "==Mighty waters cannot quench love==; rivers cannot sweep it away.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 37 - Sat Feb 6
  {
    text: "And now these three remain: faith, hope, and love; but the greatest of these is love.",
    ref: "1 Corinthians 13:13",
    marked: "And now these three remain: <<faith, hope, and love>>; but ++the greatest of these is love++.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 38 - Sun Feb 7
  {
    text: "Behold what manner of love the Father has given to us, that we should be called children of God. And that is what we are!",
    ref: "1 John 3:1a",
    marked: "Behold ==what manner of love the Father has given to us==, that we should be called ((children of God)). And that is what we are!",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 39 - Mon Feb 8
  {
    text: "A new commandment I give you: Love one another. As I have loved you, so you also must love one another.",
    ref: "John 13:34",
    marked: "A new commandment I give you: [[Love one another]]. ==As I have loved you==, so you also must love one another.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 40 - Tue Feb 9
  {
    text: "Because Your loving devotion is better than life, my lips will glorify You.",
    ref: "Psalm 63:3",
    marked: "Because ==Your loving devotion is better than life==, __my lips will glorify You__.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 41 - Wed Feb 10
  {
    text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
    ref: "1 Corinthians 13:4",
    marked: "++Love is patient, love is kind++. It does not envy, it does not boast, ~~it is not proud~~.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 42 - Thu Feb 11
  {
    text: "For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life.",
    ref: "John 3:16",
    marked: "++For God so loved the world++ that He gave His one and only Son, that everyone who believes in Him ==shall not perish but have eternal life=={*}.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 43 - Fri Feb 12
  {
    text: "This is My commandment, that you love one another as I have loved you.",
    ref: "John 15:12",
    marked: "This is My commandment, that you [[love one another]] ==as I have loved you==.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 44 - Sat Feb 13
  {
    text: "And over all these virtues put on love, which is the bond of perfect unity.",
    ref: "Colossians 3:14",
    marked: "And over all these virtues [[put on love]], which is the ((bond of perfect unity)).",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 45 - Sun Feb 14
  {
    text: "Beloved, let us love one another, because love comes from God. Everyone who loves has been born of God and knows God.",
    ref: "1 John 4:7",
    marked: "Beloved, [[let us love one another]], because ++love comes from God++. Everyone who loves has been born of God and knows God.",
    bg: "bg_valentines.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 46 - Mon Feb 15
  {
    text: "And we have come to know and believe the love that God has for us. God is love; whoever abides in love abides in God, and God in him.",
    ref: "1 John 4:16",
    marked: "And __we have come to know and believe the love that God has for us__. ++God is love++; whoever abides in love abides in God, and God in him.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 47 - Tue Feb 16
  {
    text: "Above all, love one another deeply, because love covers over a multitude of sins.",
    ref: "1 Peter 4:8",
    marked: "Above all, [[love one another deeply]], because ++love covers over a multitude of sins++.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 48 - Wed Feb 17
  {
    text: "Do everything in love.",
    ref: "1 Corinthians 16:14",
    marked: "[[Do everything in love]].",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 49 - Thu Feb 18
  {
    text: "And love consists in this: not that we loved God, but that He loved us and sent His Son as the atoning sacrifice for our sins.",
    ref: "1 John 4:10",
    marked: "And ((love)) consists in this: not that we loved God, but that ++He loved us and sent His Son++ as the atoning sacrifice for our sins.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 50 - Fri Feb 19
  {
    text: "A friend loves at all times, and a brother is born for adversity.",
    ref: "Proverbs 17:17",
    marked: "++A friend loves at all times++, and a brother is born for adversity.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 51 - Sat Feb 20
  {
    text: "A man of many companions may come to ruin, but there is a friend who stays closer than a brother.",
    ref: "Proverbs 18:24",
    marked: "A man of many companions may come to ruin, but ==there is a friend who stays closer than a brother==.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 52 - Sun Feb 21
  {
    text: "And though one may be overpowered, two can resist. Moreover, a cord of three strands is not quickly broken.",
    ref: "Ecclesiastes 4:12",
    marked: "And though one may be overpowered, two can resist. Moreover, ++a cord of three strands is not quickly broken++.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 53 - Mon Feb 22
  {
    text: "For wherever you go, I will go, and wherever you live, I will live; your people will be my people, and your God will be my God.",
    ref: "Ruth 1:16b",
    marked: "For <<wherever you go, I will go>>, and wherever you live, I will live; your people will be my people, and ==your God will be my God==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 54 - Tue Feb 23
  {
    text: "A wife of noble character, who can find? She is far more precious than rubies.",
    ref: "Proverbs 31:10",
    marked: "A wife of ((noble character)), who can find? ==She is far more precious than rubies==.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 55 - Wed Feb 24
  {
    text: "She opens her mouth with wisdom, and faithful instruction is on her tongue.",
    ref: "Proverbs 31:26",
    marked: "__She opens her mouth with wisdom__, and ((faithful instruction)) is on her tongue.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 56 - Thu Feb 25
  {
    text: "Every wise woman builds her house, but a foolish one tears it down with her own hands.",
    ref: "Proverbs 14:1",
    marked: "==Every wise woman builds her house==, but ~~a foolish one tears it down with her own hands~~.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 57 - Fri Feb 26
  {
    text: "Charm is deceptive and beauty is fleeting, but a woman who fears the LORD is to be praised.",
    ref: "Proverbs 31:30",
    marked: "~~Charm is deceptive and beauty is fleeting~~, but ==a woman who fears the LORD is to be praised==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 58 - Sat Feb 27
  {
    text: "Children are indeed a heritage from the LORD, and the fruit of the womb is His reward.",
    ref: "Psalm 127:3",
    marked: "==Children are indeed a heritage from the LORD==, and the fruit of the womb is His reward.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 59 - Sun Feb 28
  {
    text: "Beloved, I pray that in every way you may prosper and enjoy good health, as your soul also prospers.",
    ref: "3 John 1:2",
    marked: "Beloved, I pray that in every way you may ==prosper and enjoy good health==, as your ((soul)) also prospers.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 60 - Mon Mar 1
  {
    voice: "voice/march.m4a",
    text: "Because of the loving devotion of the LORD we are not consumed, for His mercies never fail. They are new every morning; great is Your faithfulness!",
    ref: "Lamentations 3:22-23",
    marked: "Because of the loving devotion of the LORD ~~we are not consumed~~, for ++His mercies never fail++. ==They are new every morning==; great is Your ((faithfulness))!",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 61 - Tue Mar 2
  {
    text: "You will indeed go out with joy and be led forth in peace; the mountains and hills will burst into song before you, and all the trees of the field will clap their hands.",
    ref: "Isaiah 55:12",
    marked: "==You will indeed go out with joy and be led forth in peace==; the mountains and hills will burst into song before you, and __all the trees of the field will clap their hands__.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 62 - Wed Mar 3
  {
    text: "The wilderness and the dry land will be glad; the desert will rejoice and blossom like a rose.",
    ref: "Isaiah 35:1",
    marked: "The wilderness and the dry land will be glad; the ((desert)) will rejoice and ==blossom like a rose==.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 63 - Thu Mar 4
  {
    text: "Therefore we do not lose heart. Though our outer self is wasting away, yet our inner self is being renewed day by day.",
    ref: "2 Corinthians 4:16",
    marked: "Therefore ~~we do not lose heart~~. Though our outer self is wasting away, yet ==our inner self is being renewed day by day==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 64 - Fri Mar 5
  {
    text: "Do not be conformed to this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what is the good, pleasing, and perfect will of God.",
    ref: "Romans 12:2",
    marked: "~~Do not be conformed to this world~~, but [[be transformed by the renewing of your mind]]. Then you will be able to test and approve what is the good, pleasing, and perfect ((will of God)).",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 65 - Sat Mar 6
  {
    text: "For we are God’s workmanship, created in Christ Jesus to do good works, which God prepared in advance as our way of life.",
    ref: "Ephesians 2:10",
    marked: "For ++we are God’s workmanship++, created in Christ Jesus to do ((good works)), which God prepared in advance as our way of life.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 66 - Sun Mar 7
  {
    text: "I will be like the dew to Israel; he will blossom like the lily and take root like the cedars of Lebanon.",
    ref: "Hosea 14:5",
    marked: "I will be like the ((dew)) to Israel; ==he will blossom like the lily== and take root like the cedars of Lebanon.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 67 - Mon Mar 8
  {
    text: "He is like a tree planted by streams of water, yielding its fruit in season, whose leaf does not wither, and who prospers in all he does.",
    ref: "Psalm 1:3",
    marked: "He is __like a tree planted by streams of water__, yielding its fruit ((in season)), whose leaf does not wither, and ==who prospers in all he does==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 68 - Tue Mar 9
  {
    text: "But blessed is the man who trusts in the LORD, whose confidence is in Him.",
    ref: "Jeremiah 17:7",
    marked: "But ++blessed is the man who trusts in the LORD++, whose ((confidence)) is in Him.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 69 - Wed Mar 10
  {
    text: "The LORD will always guide you; He will satisfy you in a sun-scorched land and strengthen your frame. You will be like a well-watered garden, like a spring whose waters never fail.",
    ref: "Isaiah 58:11",
    marked: "==The LORD will always guide you==; He will satisfy you in a sun-scorched land and strengthen your frame. __You will be like a well-watered garden__, like a spring whose waters ((never fail)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 70 - Thu Mar 11
  {
    text: "For as the earth brings forth its growth, and as a garden enables seed to spring up, so the Lord GOD will cause righteousness and praise to spring up before all the nations.",
    ref: "Isaiah 61:11",
    marked: "For as the earth brings forth its ((growth)), and as a garden enables seed to spring up, so ==the Lord GOD will cause righteousness and praise to spring up== before all the nations.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 71 - Fri Mar 12
  {
    text: "Create in me a clean heart, O God, and renew a right spirit within me.",
    ref: "Psalm 51:10",
    marked: "[[Create in me a clean heart, O God]], and ((renew)) a right spirit within me.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 72 - Sat Mar 13
  {
    text: "Let us not grow weary in well-doing, for in due time we will reap a harvest if we do not give up.",
    ref: "Galatians 6:9",
    marked: "~~Let us not grow weary in well-doing~~, for ==in due time we will reap a harvest== if we do not ((give up)).",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 73 - Sun Mar 14
  {
    text: "I am the vine and you are the branches. The one who remains in Me, and I in him, will bear much fruit. For apart from Me you can do nothing.",
    ref: "John 15:5",
    marked: "I am the vine and you are the branches. The one who ((remains in Me)), and I in him, ==will bear much fruit==. For ~~apart from Me you can do nothing~~.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 74 - Mon Mar 15
  {
    text: "But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. Against such things there is no law.",
    ref: "Galatians 5:22-23",
    marked: "But ((the fruit of the Spirit)) is <<love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control>>. Against such things there is no law.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 75 - Tue Mar 16
  {
    text: "The righteous will flourish like a palm tree, and grow like a cedar in Lebanon.",
    ref: "Psalm 92:12",
    marked: "==The righteous will flourish like a palm tree==, and grow like a cedar in Lebanon.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 76 - Wed Mar 17
  {
    text: "But one thing I do: Forgetting what is behind and straining toward what is ahead, I press on toward the goal to win the prize of God’s heavenly calling in Christ Jesus.",
    ref: "Philippians 3:13b-14",
    marked: "But one thing I do: ~~Forgetting what is behind~~ and straining toward what is ahead, [[I press on toward the goal]] to win the prize of God’s ((heavenly calling)) in Christ Jesus.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 77 - Thu Mar 18
  {
    text: "Therefore if anyone is in Christ, he is a new creation. The old has passed away. Behold, the new has come!",
    ref: "2 Corinthians 5:17",
    marked: "Therefore if anyone is in Christ, ==he is a new creation==. The old has passed away. Behold, ++the new has come++!",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 78 - Fri Mar 19
  {
    text: "I will give you a new heart and put a new spirit within you; I will remove your heart of stone and give you a heart of flesh.",
    ref: "Ezekiel 36:26",
    marked: "==I will give you a new heart== and put a new spirit within you; I will remove your heart of stone and give you a ((heart of flesh)).",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 79 - Sat Mar 20
  {
    text: "Therefore, just as you have received Christ Jesus as Lord, continue to walk in Him, rooted and built up in Him, established in the faith as you were taught, and overflowing with thankfulness.",
    ref: "Colossians 2:6-7",
    marked: "Therefore, just as you have received Christ Jesus as Lord, [[continue to walk in Him]], <<rooted and built up in Him, established in the faith>> as you were taught, and overflowing with ((thankfulness)).",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 80 - Sun Mar 21
  {
    text: "Truly, truly, I tell you, unless a kernel of wheat falls to the ground and dies, it remains only a seed. But if it dies, it bears much fruit.",
    ref: "John 12:24",
    marked: "Truly, truly, I tell you, unless ((a kernel of wheat)) falls to the ground and dies, it remains only a seed. But if it dies, ==it bears much fruit==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 81 - Mon Mar 22
  {
    text: "If that is how God clothes the grass of the field, which is here today and tomorrow is thrown into the furnace, will He not much more clothe you, O you of little faith?",
    ref: "Matthew 6:30",
    marked: "If that is how God clothes the grass of the field, which is here today and tomorrow is thrown into the furnace, ++will He not much more clothe you++, ~~O you of little faith~~?",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 82 - Tue Mar 23
  {
    text: "The grass withers and the flowers fall, but the word of our God stands forever.",
    ref: "Isaiah 40:8",
    marked: "~~The grass withers and the flowers fall~~, but ++the word of our God stands forever++.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 83 - Wed Mar 24
  {
    text: "May the favor of the Lord our God rest upon us; establish for us the work of our hands—yes, establish the work of our hands!",
    ref: "Psalm 90:17",
    marked: "==May the favor of the Lord our God rest upon us==; __establish for us the work of our hands__—yes, establish the work of our hands!",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 84 - Thu Mar 25
  {
    text: "Those who sow in tears will reap with shouts of joy.",
    ref: "Psalm 126:5",
    marked: "~~Those who sow in tears~~ ==will reap with shouts of joy==.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 85 - Fri Mar 26
  {
    text: "But He was pierced for our transgressions, He was crushed for our iniquities; the punishment that brought us peace was upon Him, and by His stripes we are healed.",
    ref: "Isaiah 53:5",
    marked: "But He was ((pierced)) for our transgressions, He was crushed for our iniquities; __the punishment that brought us peace was upon Him__, and ++by His stripes we are healed++.",
    label: "Good Friday",
    frame: "gold",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 86 - Sat Mar 27
  {
    text: "I wait for the LORD; my soul does wait, and in His word I put my hope.",
    ref: "Psalm 130:5",
    marked: "I ((wait)) for the LORD; my soul does wait, and ==in His word I put my hope==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 87 - Sun Mar 28
  {
    text: "He is not here; He has risen, just as He said! Come, see the place where He lay.",
    ref: "Matthew 28:6",
    effect: "sunrise",
    marked: "He is not here; ++He has risen++{*}, just as He said! [[Come, see the place where He lay]].",
    label: "Happy Easter",
    frame: "gold",
    bg: "bg_easter.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 88 - Mon Mar 29
  {
    text: "Jesus said to her, I am the resurrection and the life. Whoever believes in Me will live, even though he dies.",
    ref: "John 11:25",
    marked: "Jesus said to her, ++I am the resurrection and the life++. ==Whoever believes in Me will live==, even though he dies.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 89 - Tue Mar 30
  {
    text: "But thanks be to God, who gives us the victory through our Lord Jesus Christ!",
    ref: "1 Corinthians 15:57",
    marked: "But ((thanks)) be to God, ==who gives us the victory== through our Lord Jesus Christ!",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 90 - Wed Mar 31
  {
    text: "Therefore, since you have been raised with Christ, strive for the things above, where Christ is seated at the right hand of God.",
    ref: "Colossians 3:1",
    marked: "Therefore, since you have been ((raised with Christ)), [[strive for the things above]], where Christ is seated at the right hand of God.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 91 - Thu Apr 1
  {
    voice: "voice/april.m4a",
    text: "Surely God is my salvation; I will trust and not be afraid. For the LORD GOD is my strength and my song, and He also has become my salvation.",
    ref: "Isaiah 12:2",
    marked: "++Surely God is my salvation++; __I will trust and not be afraid__. For the LORD GOD is ((my strength and my song)), and He also has become my salvation.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 92 - Fri Apr 2
  {
    text: "And hope does not disappoint us, because God has poured out His love into our hearts through the Holy Spirit, whom He has given us.",
    ref: "Romans 5:5",
    marked: "And ((hope)) does not disappoint us, because ==God has poured out His love into our hearts== through the Holy Spirit, whom He has given us.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 93 - Sat Apr 3
  {
    text: "Now faith is the assurance of what we hope for and the certainty of what we do not see.",
    ref: "Hebrews 11:1",
    marked: "Now ++faith is the assurance of what we hope for++ and __the certainty of what we do not see__.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 94 - Sun Apr 4
  {
    text: "Be joyful in hope, patient in affliction, persistent in prayer.",
    ref: "Romans 12:12",
    marked: "<<Be joyful in hope, patient in affliction, persistent in prayer>>.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 95 - Mon Apr 5
  {
    text: "Let us hold resolutely to the hope we profess, for He who promised is faithful.",
    ref: "Hebrews 10:23",
    marked: "Let us [[hold resolutely to the hope we profess]], for ++He who promised is faithful++.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 96 - Tue Apr 6
  {
    text: "Rest in God alone, O my soul, for my hope comes from Him.",
    ref: "Psalm 62:5",
    marked: "[[Rest in God alone]], O my soul, for ((my hope)) comes from Him.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 97 - Wed Apr 7
  {
    text: "For everything that was written in the past was written for our instruction, so that through endurance and the encouragement of the Scriptures, we might have hope.",
    ref: "Romans 15:4",
    marked: "For everything that was written in the past was written for our instruction, so that through endurance and the encouragement of ((the Scriptures)), ==we might have hope==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 98 - Thu Apr 8
  {
    text: "The LORD is good to those who wait for Him, to the soul who seeks Him.",
    ref: "Lamentations 3:25",
    marked: "==The LORD is good to those who wait for Him==, to the soul who seeks Him.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 99 - Fri Apr 9
  {
    text: "But as for me, I will look to the LORD; I will wait for the God of my salvation. My God will hear me.",
    ref: "Micah 7:7",
    marked: "But as for me, __I will look to the LORD__; I will wait for the God of my salvation. ==My God will hear me==.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 100 - Sat Apr 10
  {
    text: "Guide me in Your truth and teach me, for You are the God of my salvation; all day long I wait for You.",
    ref: "Psalm 25:5",
    marked: "[[Guide me in Your truth and teach me]], for You are the God of my salvation; all day long I ((wait)) for You.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 101 - Sun Apr 11
  {
    text: "Take My yoke upon you and learn from Me, for I am gentle and humble in heart, and you will find rest for your souls.",
    ref: "Matthew 11:29",
    marked: "[[Take My yoke upon you and learn from Me]], for I am ((gentle and humble)) in heart, and ==you will find rest for your souls==.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 102 - Mon Apr 12
  {
    text: "He heals the brokenhearted and binds up their wounds.",
    ref: "Psalm 147:3",
    marked: "++He heals the brokenhearted++ and __binds up their wounds__.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 103 - Tue Apr 13
  {
    text: "The LORD is near to the brokenhearted; He saves the contrite in spirit.",
    ref: "Psalm 34:18",
    marked: "==The LORD is near to the brokenhearted==; He saves the contrite in spirit.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 104 - Wed Apr 14
  {
    text: "You turned my mourning into dancing; You peeled off my sackcloth and clothed me with joy.",
    ref: "Psalm 30:11",
    marked: "==You turned my mourning into dancing==; You peeled off my sackcloth and clothed me with ((joy)).",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 105 - Thu Apr 15
  {
    text: "to give them a crown of beauty for ashes, the oil of joy for mourning, and a garment of praise for a spirit of despair.",
    ref: "Isaiah 61:3b",
    marked: "to give them <<a crown of beauty for ashes, the oil of joy for mourning, and a garment of praise for a spirit of despair>>.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 106 - Fri Apr 16
  {
    text: "For our light and momentary affliction is producing for us an eternal weight of glory that is far beyond comparison.",
    ref: "2 Corinthians 4:17",
    marked: "For ~~our light and momentary affliction~~ is producing for us ==an eternal weight of glory== that is far beyond comparison.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 107 - Sat Apr 17
  {
    text: "‘He will wipe away every tear from their eyes,’ and there will be no more death or mourning or crying or pain, for the former things have passed away.",
    ref: "Revelation 21:4",
    butterflies: true,
    marked: "‘==He will wipe away every tear from their eyes==,’ and there will be ++no more death or mourning or crying or pain++, for the former things have passed away.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 108 - Sun Apr 18
  {
    text: "When anxiety overwhelms me, Your consolation delights my soul.",
    ref: "Psalm 94:19",
    marked: "~~When anxiety overwhelms me~~, ==Your consolation delights my soul==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 109 - Mon Apr 19
  {
    text: "Can a woman forget her nursing child, or lack compassion for the son of her womb? Even if she could forget, I will not forget you!",
    ref: "Isaiah 49:15",
    marked: "~~Can a woman forget her nursing child~~, or lack compassion for the son of her womb? Even if she could forget, ++I will not forget you++!",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 110 - Tue Apr 20
  {
    text: "Because I live, you also will live.",
    ref: "John 14:19b",
    marked: "++Because I live, you also will live++.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 111 - Wed Apr 21
  {
    text: "For He will command His angels concerning you to guard you in all your ways.",
    ref: "Psalm 91:11",
    marked: "For ==He will command His angels concerning you to guard you== in all your ways.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 112 - Thu Apr 22
  {
    text: "Though you have not seen Him, you love Him; and though you do not see Him now, you believe in Him and rejoice with an inexpressible and glorious joy.",
    ref: "1 Peter 1:8",
    marked: "Though you have not seen Him, you ((love Him)); and though you do not see Him now, you believe in Him and ==rejoice with an inexpressible and glorious joy==.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 113 - Fri Apr 23
  {
    text: "The LORD is good, a stronghold in the day of distress; He cares for those who trust in Him.",
    ref: "Nahum 1:7",
    marked: "==The LORD is good, a stronghold in the day of distress==; He ((cares)) for those who trust in Him.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 114 - Sat Apr 24
  {
    text: "The LORD is my strength and my shield; my heart trusts in Him, and I am helped. Therefore my heart rejoices, and I give thanks to Him with my song.",
    ref: "Psalm 28:7",
    marked: "==The LORD is my strength and my shield==; __my heart trusts in Him, and I am helped__. Therefore my heart rejoices, and I give thanks to Him with my song.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 115 - Sun Apr 25
  {
    text: "My flesh and my heart may fail, but God is the strength of my heart and my portion forever.",
    ref: "Psalm 73:26",
    marked: "~~My flesh and my heart may fail~~, but ++God is the strength of my heart and my portion forever++.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 116 - Mon Apr 26
  {
    text: "Why are you downcast, O my soul? Why the unease within me? Put your hope in God, for I will yet praise Him, my Savior and my God.",
    ref: "Psalm 42:11",
    marked: "~~Why are you downcast, O my soul~~? Why the unease within me? [[Put your hope in God]], for ==I will yet praise Him==, my Savior and my God.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 117 - Tue Apr 27
  {
    text: "Cast your burden upon the LORD and He will sustain you; He will never let the righteous be shaken.",
    ref: "Psalm 55:22",
    marked: "[[Cast your burden upon the LORD]] and ==He will sustain you==; He will never let the righteous be shaken.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 118 - Wed Apr 28
  {
    text: "The LORD is near to all who call on Him, to all who call out to Him in truth.",
    ref: "Psalm 145:18",
    marked: "==The LORD is near to all who call on Him==, to all who call out to Him in truth.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 119 - Thu Apr 29
  {
    text: "And we know that God works all things together for the good of those who love Him, who are called according to His purpose.",
    ref: "Romans 8:28",
    marked: "And we know that ++God works all things together for the good++ of those who love Him, who are called according to ((His purpose)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 120 - Fri Apr 30
  {
    text: "What then shall we say in response to these things? If God is for us, who can be against us?",
    ref: "Romans 8:31",
    marked: "What then shall we say in response to these things? ++If God is for us, who can be against us++{*}?",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 121 - Sat May 1
  {
    voice: "voice/may.m4a",
    text: "Make a joyful noise to the LORD, all the earth; break forth—let your cry ring out, and sing praises!",
    ref: "Psalm 98:4",
    marked: "[[Make a joyful noise to the LORD]], all the earth; break forth—let your cry ring out, and ((sing praises))!",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 122 - Sun May 2
  {
    text: "The LORD has done great things for us; we are filled with joy.",
    ref: "Psalm 126:3",
    marked: "==The LORD has done great things for us==; we are filled with ((joy)).",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 123 - Mon May 3
  {
    text: "So also you have sorrow now, but I will see you again and your hearts will rejoice, and no one will take away your joy.",
    ref: "John 16:22",
    marked: "So also ~~you have sorrow now~~, but I will see you again and your hearts will rejoice, and ==no one will take away your joy==.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 124 - Tue May 4
  {
    text: "Do not grieve, for the joy of the LORD is your strength.",
    ref: "Nehemiah 8:10b",
    marked: "~~Do not grieve~~, for ++the joy of the LORD is your strength++.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 125 - Wed May 5
  {
    text: "For the kingdom of God is not a matter of eating and drinking, but of righteousness, peace, and joy in the Holy Spirit.",
    ref: "Romans 14:17",
    marked: "For the kingdom of God is not a matter of eating and drinking, but of <<righteousness, peace, and joy>> in ((the Holy Spirit)).",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 126 - Thu May 6
  {
    text: "But let all who take refuge in You rejoice; let them ever shout for joy. May You shelter them, that those who love Your name may rejoice in You.",
    ref: "Psalm 5:11",
    marked: "But let all who ((take refuge)) in You rejoice; ==let them ever shout for joy==. __May You shelter them__, that those who love Your name may rejoice in You.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 127 - Fri May 7
  {
    text: "Rejoice at all times.",
    ref: "1 Thessalonians 5:16",
    marked: "[[Rejoice at all times]].",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 128 - Sat May 8
  {
    text: "I have told you these things so that My joy may be in you and your joy may be complete.",
    ref: "John 15:11",
    marked: "I have told you these things so that ==My joy may be in you== and ++your joy may be complete++.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 129 - Sun May 9
  {
    voice: "voice/mothers-day.m4a",
    text: "Her children rise up and call her blessed; her husband praises her as well: “Many daughters have done noble things, but you surpass them all!”",
    ref: "Proverbs 31:28-29",
    marked: "++Her children rise up and call her blessed++; her husband praises her as well: “Many daughters have done noble things, but ==you surpass them all==!”",
    label: "Happy Mother's Day",
    frame: "gold",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 130 - Mon May 10
  {
    text: "A joyful heart is good medicine, but a broken spirit dries up the bones.",
    ref: "Proverbs 17:22",
    marked: "==A joyful heart is good medicine==, but ~~a broken spirit dries up the bones~~.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 131 - Tue May 11
  {
    text: "A joyful heart makes a cheerful countenance, but sorrow of the heart crushes the spirit.",
    ref: "Proverbs 15:13",
    marked: "==A joyful heart makes a cheerful countenance==, but sorrow of the heart crushes the spirit.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 132 - Wed May 12
  {
    text: "The light of the eyes cheers the heart, and good news nourishes the bones.",
    ref: "Proverbs 15:30",
    marked: "==The light of the eyes cheers the heart==, and ((good news)) nourishes the bones.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 133 - Thu May 13
  {
    text: "For the LORD will comfort Zion and will look with compassion on all her ruins; He will make her wilderness like Eden and her desert like the garden of the LORD. Joy and gladness will be found in her, thanksgiving and melodious song.",
    ref: "Isaiah 51:3",
    marked: "==For the LORD will comfort Zion== and will look with compassion on all her ruins; __He will make her wilderness like Eden__ and her desert like the garden of the LORD. <<Joy and gladness will be found in her>>, thanksgiving and melodious song.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 134 - Fri May 14
  {
    text: "I am a rose of Sharon, a lily of the valley.",
    ref: "Song of Solomon 2:1",
    marked: "I am a ((rose of Sharon)), a ((lily of the valley)).",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 135 - Sat May 15
  {
    text: "Rejoice in the Lord always. I will say it again: Rejoice!",
    ref: "Philippians 4:4",
    marked: "[[Rejoice in the Lord always]]. I will say it again: Rejoice!{*}",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 136 - Sun May 16
  {
    text: "It will bloom profusely and rejoice with joy and singing.",
    ref: "Isaiah 35:2a",
    marked: "==It will bloom profusely== and rejoice with ((joy and singing)).",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 137 - Mon May 17
  {
    text: "In the days to come, Jacob will take root. Israel will bud and blossom and fill the whole world with fruit.",
    ref: "Isaiah 27:6",
    marked: "In the days to come, Jacob will ((take root)). ==Israel will bud and blossom== and fill the whole world with fruit.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 138 - Tue May 18
  {
    text: "As a mother comforts her son, so will I comfort you, and you will be consoled over Jerusalem.",
    ref: "Isaiah 66:13",
    marked: "As ((a mother)) comforts her son, ++so will I comfort you++, and you will be consoled over Jerusalem.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 139 - Wed May 19
  {
    text: "Let the heavens be glad and the earth rejoice; let the sea resound, and all that fills it.",
    ref: "Psalm 96:11",
    marked: "<<Let the heavens be glad and the earth rejoice>>; let the sea resound, and all that fills it.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 140 - Thu May 20
  {
    text: "How many are Your works, O LORD! In wisdom You have made them all; the earth is full of Your creatures.",
    ref: "Psalm 104:24",
    marked: "How many are ((Your works)), O LORD! In wisdom You have made them all; ==the earth is full of Your creatures==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 141 - Fri May 21
  {
    text: "In the same way, I tell you, there is joy in the presence of God’s angels over one sinner who repents.",
    ref: "Luke 15:10",
    marked: "In the same way, I tell you, ==there is joy in the presence of God’s angels== over ((one sinner who repents)).",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 142 - Sat May 22
  {
    text: "The heavens declare the glory of God; the skies proclaim the work of His hands.",
    ref: "Psalm 19:1",
    marked: "==The heavens declare the glory of God==; the skies proclaim ((the work of His hands)).",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 143 - Sun May 23
  {
    text: "O LORD, our Lord, how majestic is Your name in all the earth! You have set Your glory above the heavens.",
    ref: "Psalm 8:1",
    marked: "O LORD, our Lord, ++how majestic is Your name in all the earth++! You have set Your glory above the heavens.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 144 - Mon May 24
  {
    text: "The earth is the LORD’s, and the fullness thereof, the world and all who dwell therein.",
    ref: "Psalm 24:1",
    marked: "++The earth is the LORD’s++, and the fullness thereof, the world and all who dwell therein.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 145 - Tue May 25
  {
    text: "Consider it pure joy, my brothers, when you encounter trials of many kinds.",
    ref: "James 1:2",
    marked: "++Consider it pure joy++, my brothers, when you encounter ~~trials of many kinds~~.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 146 - Wed May 26
  {
    text: "The pastures are clothed with flocks, and the valleys are decked with grain. They shout in triumph; indeed, they sing.",
    ref: "Psalm 65:13",
    marked: "The ((pastures)) are clothed with flocks, and the valleys are decked with grain. __They shout in triumph; indeed, they sing__.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 147 - Thu May 27
  {
    text: "For You, O LORD, have made me glad by Your deeds; I sing for joy at the works of Your hands.",
    ref: "Psalm 92:4",
    marked: "For ==You, O LORD, have made me glad by Your deeds==; I sing for joy at the works of Your hands.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 148 - Fri May 28
  {
    text: "For the LORD takes pleasure in His people; He adorns the afflicted with salvation.",
    ref: "Psalm 149:4",
    marked: "For ==the LORD takes pleasure in His people==; He ((adorns)) the afflicted with salvation.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 149 - Sat May 29
  {
    text: "So the redeemed of the LORD will return and enter Zion with singing, crowned with everlasting joy. Gladness and joy will overtake them, and sorrow and sighing will flee.",
    ref: "Isaiah 35:10",
    marked: "So the ((redeemed)) of the LORD will return and enter Zion with singing, ==crowned with everlasting joy==. Gladness and joy will overtake them, and ++sorrow and sighing will flee++.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 150 - Sun May 30
  {
    text: "I will be glad and rejoice in You; I will sing praise to Your name, O Most High.",
    ref: "Psalm 9:2",
    marked: "__I will be glad and rejoice in You__; I will sing praise to Your name, ((O Most High)).",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 151 - Mon May 31
  {
    text: "Greater love has no one than this, that he lay down his life for his friends.",
    ref: "John 15:13",
    marked: "++Greater love has no one than this++, that he lay down his life for his friends.",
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
    text: "Peace I leave with you; My peace I give to you. I do not give to you as the world gives. Do not let your hearts be troubled; do not be afraid.",
    ref: "John 14:27",
    marked: "==Peace I leave with you; My peace I give to you==. I do not give to you ((as the world gives)). ~~Do not let your hearts be troubled; do not be afraid~~.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 153 - Wed Jun 2
  {
    text: "You will keep in perfect peace the steadfast of mind, because he trusts in You.",
    ref: "Isaiah 26:3",
    marked: "==You will keep in perfect peace== the ((steadfast of mind)), because he trusts in You.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 154 - Thu Jun 3
  {
    text: "I will lie down and sleep in peace, for You alone, O LORD, make me dwell in safety.",
    ref: "Psalm 4:8",
    marked: "==I will lie down and sleep in peace==, for You alone, O LORD, make me dwell in ((safety)).",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 155 - Fri Jun 4
  {
    text: "Come to Me, all you who are weary and burdened, and I will give you rest.",
    ref: "Matthew 11:28",
    marked: "[[Come to Me]], all you who are weary and burdened, and ==I will give you rest==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 156 - Sat Jun 5
  {
    text: "The God of peace be with all of you. Amen.",
    ref: "Romans 15:33",
    marked: "++The God of peace be with all of you++. Amen.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 157 - Sun Jun 6
  {
    text: "Be still before the LORD and wait patiently for Him.",
    ref: "Psalm 37:7a",
    marked: "[[Be still before the LORD]] and __wait patiently for Him__.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 158 - Mon Jun 7
  {
    text: "Be still and know that I am God.",
    ref: "Psalm 46:10a",
    marked: "++Be still and know that I am God++{*}.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 159 - Tue Jun 8
  {
    text: "Even though I walk through the valley of the shadow of death, I will fear no evil, for You are with me; Your rod and Your staff, they comfort me.",
    ref: "Psalm 23:4",
    marked: "Even though I walk through ~~the valley of the shadow of death~~, ++I will fear no evil, for You are with me++; Your rod and Your staff, they ((comfort)) me.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 160 - Wed Jun 9
  {
    text: "Surely goodness and mercy will follow me all the days of my life, and I will dwell in the house of the LORD forever.",
    ref: "Psalm 23:6",
    marked: "==Surely goodness and mercy will follow me all the days of my life==, and I will dwell in the house of the LORD ((forever)).",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 161 - Thu Jun 10
  {
    text: "I have told you these things so that in Me you may have peace. In the world you will have tribulation. But take courage; I have overcome the world!",
    ref: "John 16:33",
    marked: "I have told you these things so that in Me you may have peace. ~~In the world you will have tribulation~~. But [[take courage]]; ++I have overcome the world++!",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 162 - Fri Jun 11
  {
    text: "Let the peace of Christ rule in your hearts, for to this you were called as members of one body. And be thankful.",
    ref: "Colossians 3:15",
    marked: "[[Let the peace of Christ rule in your hearts]], for to this you were called as members of one body. And be ((thankful)).",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 163 - Sat Jun 12
  {
    text: "Now may the Lord of peace Himself give you peace at all times and in every way. The Lord be with all of you.",
    ref: "2 Thessalonians 3:16",
    marked: "Now may ==the Lord of peace Himself give you peace at all times and in every way==. The Lord be with all of you.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 164 - Sun Jun 13
  {
    text: "Then my people will dwell in a peaceful place, in safe and secure places of rest.",
    ref: "Isaiah 32:18",
    marked: "Then my people will dwell in a peaceful place, in ==safe and secure places of rest==.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 165 - Mon Jun 14
  {
    text: "Blessed are the peacemakers, for they will be called sons of God.",
    ref: "Matthew 5:9",
    marked: "==Blessed are the peacemakers==, for they will be called ((sons of God)).",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 166 - Tue Jun 15
  {
    text: "When you lie down, you will not be afraid; when you rest, your sleep will be sweet.",
    ref: "Proverbs 3:24",
    marked: "When you lie down, ~~you will not be afraid~~; when you rest, ==your sleep will be sweet==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 167 - Wed Jun 16
  {
    text: "For My yoke is easy and My burden is light.",
    ref: "Matthew 11:30",
    marked: "For ++My yoke is easy and My burden is light++.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 168 - Thu Jun 17
  {
    text: "If it is possible on your part, live at peace with everyone.",
    ref: "Romans 12:18",
    marked: "If it is possible on your part, [[live at peace with everyone]].",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 169 - Fri Jun 18
  {
    text: "Then Jesus got up and rebuked the wind and the sea. “Silence!” He commanded. “Be still!” And the wind died down, and it was perfectly calm.",
    ref: "Mark 4:39",
    marked: "Then Jesus got up and ((rebuked the wind and the sea)). “Silence!” He commanded. “[[Be still!]]” And the wind died down, and ==it was perfectly calm==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 170 - Sat Jun 19
  {
    text: "And the LORD answered, “My Presence will go with you, and I will give you rest.”",
    ref: "Exodus 33:14",
    marked: "And the LORD answered, “++My Presence will go with you++, and ==I will give you rest==.”",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 171 - Sun Jun 20
  {
    text: "He restores my soul; He guides me in the paths of righteousness for the sake of His name.",
    ref: "Psalm 23:3",
    marked: "++He restores my soul++; ==He guides me in the paths of righteousness== for the sake of His name.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 172 - Mon Jun 21
  {
    text: "Come with Me privately to a solitary place, and let us rest for a while.",
    ref: "Mark 6:31b",
    marked: "[[Come with Me]] privately to a solitary place, and let us ((rest for a while)).",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 173 - Tue Jun 22
  {
    text: "He alone is my rock and my salvation. He is my fortress; I will never be shaken.",
    ref: "Psalm 62:2",
    marked: "==He alone is my rock and my salvation==. He is my fortress; ++I will never be shaken++.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 174 - Wed Jun 23
  {
    text: "In God alone my soul finds rest; my salvation comes from Him.",
    ref: "Psalm 62:1",
    marked: "In God alone my soul finds ((rest)); ==my salvation comes from Him==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 175 - Thu Jun 24
  {
    text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Today has enough trouble of its own.",
    ref: "Matthew 6:34",
    marked: "Therefore ~~do not worry about tomorrow~~, for tomorrow will worry about itself. ((Today)) has enough trouble of its own.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 176 - Fri Jun 25
  {
    text: "He who dwells in the shelter of the Most High will abide in the shadow of the Almighty.",
    ref: "Psalm 91:1",
    marked: "He who dwells in ((the shelter of the Most High)) ==will abide in the shadow of the Almighty==.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 177 - Sat Jun 26
  {
    text: "I will say to the LORD, “You are my refuge and my fortress, my God, in whom I trust.”",
    ref: "Psalm 91:2",
    marked: "I will say to the LORD, “++You are my refuge and my fortress++, my God, in whom I ((trust)).”",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 178 - Sun Jun 27
  {
    text: "The LORD will guard you from all evil; He will preserve your soul. The LORD will watch over your coming and going, both now and forevermore.",
    ref: "Psalm 121:7-8",
    marked: "==The LORD will guard you from all evil==; He will preserve your soul. The LORD will watch over __your coming and going__, both now and ((forevermore)).",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 179 - Mon Jun 28
  {
    text: "Though the mountains may be removed and the hills may be shaken, My loving devotion will not depart from you, and My covenant of peace will not be broken, says the LORD, who has compassion on you.",
    ref: "Isaiah 54:10",
    marked: "Though ~~the mountains may be removed~~ and the hills may be shaken, ++My loving devotion will not depart from you++, and My covenant of ((peace)) will not be broken, says the LORD, who has compassion on you.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 180 - Tue Jun 29
  {
    text: "Therefore, since we have been justified through faith, we have peace with God through our Lord Jesus Christ.",
    ref: "Romans 5:1",
    marked: "Therefore, since we have been ((justified)) through faith, ++we have peace with God++ through our Lord Jesus Christ.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 181 - Wed Jun 30
  {
    text: "Do not let your hearts be troubled. You believe in God; believe in Me as well.",
    ref: "John 14:1",
    marked: "~~Do not let your hearts be troubled~~. You believe in God; [[believe in Me as well]].",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 182 - Thu Jul 1
  {
    voice: "voice/july.m4a",
    text: "I can do all things through Christ who gives me strength.",
    ref: "Philippians 4:13",
    marked: "++I can do all things through Christ++{*} who gives me strength.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 183 - Fri Jul 2
  {
    text: "That is why, for the sake of Christ, I delight in weaknesses, in insults, in hardships, in persecutions, in difficulties. For when I am weak, then I am strong.",
    ref: "2 Corinthians 12:10",
    marked: "That is why, for the sake of Christ, ~~I delight in weaknesses~~, in insults, in hardships, in persecutions, in difficulties. For ++when I am weak, then I am strong++.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 184 - Sat Jul 3
  {
    text: "God is our refuge and strength, an ever-present help in times of trouble.",
    ref: "Psalm 46:1",
    marked: "God is our ((refuge and strength)), ==an ever-present help in times of trouble==.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 185 - Sun Jul 4
  {
    text: "It is for freedom that Christ has set us free. Stand firm, then, and do not be encumbered once more by a yoke of slavery.",
    ref: "Galatians 5:1",
    effect: "fireworks",
    marked: "It is for freedom that Christ has set us free. [[Stand firm]], then, and ~~do not be encumbered once more by a yoke of slavery~~.",
    label: "Independence Day",
    frame: "gold",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 186 - Mon Jul 5
  {
    text: "Finally, be strong in the Lord and in His mighty power.",
    ref: "Ephesians 6:10",
    marked: "Finally, [[be strong in the Lord]] and in His ((mighty power)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 187 - Tue Jul 6
  {
    text: "For God has not given us a spirit of fear, but of power, love, and self-control.",
    ref: "2 Timothy 1:7",
    marked: "For God has not given us ~~a spirit of fear~~, but <<of power, love, and self-control>>.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 188 - Wed Jul 7
  {
    text: "Be strong and courageous, all you who hope in the LORD.",
    ref: "Psalm 31:24",
    marked: "[[Be strong and courageous]], all you who ((hope)) in the LORD.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 189 - Thu Jul 8
  {
    text: "Be on the alert. Stand firm in the faith. Be men of courage. Be strong.",
    ref: "1 Corinthians 16:13",
    marked: "Be on the alert. [[Stand firm in the faith]]. Be men of courage. ((Be strong)).",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 190 - Fri Jul 9
  {
    text: "He gives power to the faint and increases the strength of the weak.",
    ref: "Isaiah 40:29",
    marked: "==He gives power to the faint== and increases the ((strength)) of the weak.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 191 - Sat Jul 10
  {
    text: "My grace is sufficient for you, for My power is perfected in weakness.",
    ref: "2 Corinthians 12:9b",
    marked: "++My grace is sufficient for you++, for ==My power is perfected in weakness==.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 192 - Sun Jul 11
  {
    text: "My soul melts with sorrow; strengthen me according to Your word.",
    ref: "Psalm 119:28",
    marked: "~~My soul melts with sorrow~~; __strengthen me according to Your word__.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 193 - Mon Jul 12
  {
    text: "The LORD is my strength and my song, and He has become my salvation. He is my God, and I will praise Him, my father’s God, and I will exalt Him.",
    ref: "Exodus 15:2",
    marked: "==The LORD is my strength and my song==, and He has become my ((salvation)). He is my God, and I will praise Him, my father’s God, and __I will exalt Him__.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 194 - Tue Jul 13
  {
    text: "I have fought the good fight, I have finished the race, I have kept the faith.",
    ref: "2 Timothy 4:7",
    marked: "<<I have fought the good fight, I have finished the race, I have kept the faith>>.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 195 - Wed Jul 14
  {
    text: "On the day I called, You answered me; You emboldened me and strengthened my soul.",
    ref: "Psalm 138:3",
    marked: "On the day I ((called)), You answered me; You emboldened me and ==strengthened my soul==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 196 - Thu Jul 15
  {
    text: "My salvation and my honor rest on God, my strong rock; my refuge is in God.",
    ref: "Psalm 62:7",
    marked: "==My salvation and my honor rest on God==, my ((strong rock)); my refuge is in God.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 197 - Fri Jul 16
  {
    text: "I love You, O LORD, my strength.",
    ref: "Psalm 18:1",
    marked: "++I love You, O LORD, my strength++.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 198 - Sat Jul 17
  {
    text: "For I am the LORD your God, who takes hold of your right hand and tells you: Do not fear, I will help you.",
    ref: "Isaiah 41:13",
    marked: "For I am the LORD your God, ==who takes hold of your right hand== and tells you: ~~Do not fear~~, ++I will help you++.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 199 - Sun Jul 18
  {
    text: "When you pass through the waters, I will be with you; and when you go through the rivers, they will not overwhelm you. When you walk through the fire, you will not be scorched; the flames will not set you ablaze.",
    ref: "Isaiah 43:2",
    marked: "When you pass through the waters, ==I will be with you==; and when you go through the rivers, they will not overwhelm you. ~~When you walk through the fire~~, ++you will not be scorched++; the flames will not set you ablaze.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 200 - Mon Jul 19
  {
    text: "He will not allow your foot to slip; your Protector will not slumber.",
    ref: "Psalm 121:3",
    marked: "==He will not allow your foot to slip==; ((your Protector)) will not slumber.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 201 - Tue Jul 20
  {
    text: "You, little children, are from God and have overcome them, because greater is He who is in you than he who is in the world.",
    ref: "1 John 4:4",
    marked: "You, little children, are from God and have ((overcome)) them, because ++greater is He who is in you than he who is in the world++.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 202 - Wed Jul 21
  {
    text: "When I am afraid, I put my trust in You.",
    ref: "Psalm 56:3",
    marked: "~~When I am afraid~~, ++I put my trust in You++.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 203 - Thu Jul 22
  {
    text: "The LORD is on my side; I will not be afraid. What can man do to me?",
    ref: "Psalm 118:6",
    marked: "==The LORD is on my side==; __I will not be afraid__. What can man do to me?",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 204 - Fri Jul 23
  {
    label: "My Favorite Verse",
    frame: "purple",
    text: "The LORD is my shepherd; I shall not want. He makes me lie down in green pastures; He leads me beside quiet waters.",
    ref: "Psalm 23:1-2",
    marked: "==The LORD is my shepherd==; __I shall not want__. He makes me lie down in green pastures; He leads me beside ((quiet waters)).",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 205 - Sat Jul 24
  {
    text: "Blessed is the man who perseveres under trial, because when he has stood the test, he will receive the crown of life that God has promised to those who love Him.",
    ref: "James 1:12",
    marked: "==Blessed is the man who perseveres under trial==, because when he has stood the test, he will receive ((the crown of life)) that God has promised to those who love Him.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 206 - Sun Jul 25
  {
    text: "The name of the LORD is a strong tower; the righteous run to it and are safe.",
    ref: "Proverbs 18:10",
    marked: "==The name of the LORD is a strong tower==; the righteous run to it and are ((safe)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 207 - Mon Jul 26
  {
    text: "She girds herself with strength and shows that her arms are strong.",
    ref: "Proverbs 31:17",
    marked: "__She girds herself with strength__ and shows that her ((arms)) are strong.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 208 - Tue Jul 27
  {
    text: "I ask that out of the riches of His glory He may strengthen you with power through His Spirit in your inner being.",
    ref: "Ephesians 3:16",
    marked: "I ask that out of the ((riches of His glory)) ==He may strengthen you with power through His Spirit in your inner being==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 209 - Wed Jul 28
  {
    text: "No, in all these things we are more than conquerors through Him who loved us.",
    ref: "Romans 8:37",
    marked: "No, in all these things ++we are more than conquerors++ through ((Him who loved us)).",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 210 - Thu Jul 29
  {
    text: "Seek out the LORD and His strength; seek His face always.",
    ref: "1 Chronicles 16:11",
    marked: "[[Seek out the LORD and His strength]]; __seek His face always__.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 211 - Fri Jul 30
  {
    text: "Therefore, since we are surrounded by such a great cloud of witnesses, let us throw off every encumbrance and the sin that so easily entangles, and let us run with endurance the race set out for us.",
    ref: "Hebrews 12:1",
    marked: "Therefore, since we are surrounded by such ((a great cloud of witnesses)), let us throw off every encumbrance and ~~the sin that so easily entangles~~, and [[let us run with endurance the race set out for us]].",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 212 - Sat Jul 31
  {
    text: "I will come in the strength of the Lord GOD; I will proclaim Your righteousness—Yours alone.",
    ref: "Psalm 71:16",
    marked: "__I will come in the strength of the Lord GOD__; I will proclaim Your ((righteousness))—Yours alone.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 213 - Sun Aug 1
  {
    voice: "voice/august.m4a",
    text: "Never will I leave you, never will I forsake you.",
    ref: "Hebrews 13:5b",
    marked: "++Never will I leave you, never will I forsake you++{*}.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 214 - Mon Aug 2
  {
    text: "Those who trust in the LORD are like Mount Zion. It cannot be moved; it abides forever.",
    ref: "Psalm 125:1",
    marked: "==Those who trust in the LORD are like Mount Zion==. It cannot be moved; it ((abides forever)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 215 - Tue Aug 3
  {
    text: "Your loving devotion, O LORD, reaches to the heavens, Your faithfulness to the clouds.",
    ref: "Psalm 36:5",
    marked: "Your ((loving devotion)), O LORD, reaches to the heavens, ==Your faithfulness to the clouds==.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 216 - Wed Aug 4
  {
    text: "I will sing of the loving devotion of the LORD forever; with my mouth I will proclaim Your faithfulness to all generations.",
    ref: "Psalm 89:1",
    marked: "__I will sing of the loving devotion of the LORD forever__; with my mouth I will proclaim Your faithfulness to ((all generations)).",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 217 - Thu Aug 5
  {
    text: "Look at the birds of the air: They do not sow or reap or gather into barns, and yet your heavenly Father feeds them. Are you not much more valuable than they?",
    ref: "Matthew 6:26",
    marked: "[[Look at the birds of the air]]: They do not sow or reap or gather into barns, and yet ((your heavenly Father)) feeds them. ++Are you not much more valuable than they?++",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 218 - Fri Aug 6
  {
    text: "Know therefore that the LORD your God is God, the faithful God who keeps His covenant of loving devotion for a thousand generations of those who love Him and keep His commandments.",
    ref: "Deuteronomy 7:9",
    marked: "Know therefore that the LORD your God is God, ((the faithful God)) who ==keeps His covenant of loving devotion== __for a thousand generations__ of those who love Him and keep His commandments.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 219 - Sat Aug 7
  {
    text: "God, who has called you into fellowship with His Son Jesus Christ our Lord, is faithful.",
    ref: "1 Corinthians 1:9",
    marked: "God, who has called you into ((fellowship)) with His Son Jesus Christ our Lord, ++is faithful++.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 220 - Sun Aug 8
  {
    text: "The One who calls you is faithful, and He will do it.",
    ref: "1 Thessalonians 5:24",
    marked: "++The One who calls you is faithful++, and ==He will do it==.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 221 - Mon Aug 9
  {
    text: "But the Lord is faithful, and He will strengthen you and guard you from the evil one.",
    ref: "2 Thessalonians 3:3",
    marked: "But ++the Lord is faithful++, and ==He will strengthen you and guard you from the evil one==.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 222 - Tue Aug 10
  {
    text: "For the LORD is good, and His loving devotion endures forever; His faithfulness continues to all generations.",
    ref: "Psalm 100:5",
    marked: "For ++the LORD is good++, and ==His loving devotion endures forever==; His faithfulness continues to ((all generations)).",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 223 - Wed Aug 11
  {
    text: "Some trust in chariots and others in horses, but we trust in the name of the LORD our God.",
    ref: "Psalm 20:7",
    marked: "~~Some trust in chariots~~ and others in horses, but ++we trust in the name of the LORD our God++.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 224 - Thu Aug 12
  {
    text: "Jesus Christ is the same yesterday and today and forever.",
    ref: "Hebrews 13:8",
    marked: "++Jesus Christ is the same yesterday and today and forever++.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 225 - Fri Aug 13
  {
    text: "Commit your way to the LORD; trust in Him, and He will do it.",
    ref: "Psalm 37:5",
    marked: "[[Commit your way to the LORD]]; trust in Him, and ==He will do it==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 226 - Sat Aug 14
  {
    text: "And without faith it is impossible to please God. For anyone who approaches Him must believe that He exists and that He rewards those who earnestly seek Him.",
    ref: "Hebrews 11:6",
    marked: "And ~~without faith it is impossible to please God~~. For anyone who approaches Him must believe that He exists and that ==He rewards those who earnestly seek Him==.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 227 - Sun Aug 15
  {
    text: "For all the promises of God are “Yes” in Christ. And so through Him, our “Amen” is spoken to the glory of God.",
    ref: "2 Corinthians 1:20",
    marked: "For ++all the promises of God are “Yes” in Christ++. And so through Him, our “((Amen))” is spoken to the glory of God.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 228 - Mon Aug 16
  {
    voice: "voice/birthday.m4a",
    text: "I praise You, for I am fearfully and wonderfully made.",
    ref: "Psalm 139:14a",
    effect: "cake",
    marked: "I praise You, for ++I am fearfully and wonderfully made++{*}.",
    label: "Happy Birthday",
    frame: "pink",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 229 - Tue Aug 17
  {
    text: "For I know the plans I have for you, declares the LORD, plans to prosper you and not to harm you, to give you a future and a hope.",
    ref: "Jeremiah 29:11",
    marked: "For I know the ((plans)) I have for you, declares the LORD, ==plans to prosper you and not to harm you==, ++to give you a future and a hope++.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 230 - Wed Aug 18
  {
    text: "For the LORD God is a sun and a shield; the LORD gives grace and glory; He withholds no good thing from those who walk with integrity.",
    ref: "Psalm 84:11",
    marked: "For the LORD God is ((a sun and a shield)); the LORD gives grace and glory; ==He withholds no good thing from those who walk with integrity==.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 231 - Thu Aug 19
  {
    text: "And even the very hairs of your head are all numbered. So do not be afraid; you are worth more than many sparrows.",
    ref: "Luke 12:7",
    marked: "And even ((the very hairs of your head)) are all numbered. So ~~do not be afraid~~; ==you are worth more than many sparrows==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 232 - Fri Aug 20
  {
    text: "For You, O Lord, are kind and forgiving, rich in loving devotion to all who call on You.",
    ref: "Psalm 86:5",
    marked: "For You, O Lord, are ((kind and forgiving)), ==rich in loving devotion to all who call on You==.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 233 - Sat Aug 21
  {
    text: "The LORD will fulfill His purpose for me. O LORD, Your loving devotion endures forever—do not abandon the works of Your hands.",
    ref: "Psalm 138:8",
    marked: "==The LORD will fulfill His purpose for me==. O LORD, __Your loving devotion endures forever__—do not abandon the works of Your hands.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 234 - Sun Aug 22
  {
    text: "The fear of man is a snare, but whoever trusts in the LORD is set securely on high.",
    ref: "Proverbs 29:25",
    marked: "~~The fear of man is a snare~~, but ==whoever trusts in the LORD is set securely on high==.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 235 - Mon Aug 23
  {
    text: "Every word of God is flawless; He is a shield to those who take refuge in Him.",
    ref: "Proverbs 30:5",
    marked: "++Every word of God is flawless++; ==He is a shield to those who take refuge in Him==.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 236 - Tue Aug 24
  {
    text: "Trust in the LORD forever, because GOD the LORD is the Rock eternal.",
    ref: "Isaiah 26:4",
    marked: "[[Trust in the LORD forever]], because GOD the LORD is ((the Rock eternal)).",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 237 - Wed Aug 25
  {
    text: "O LORD, You are my God! I will exalt You; I will praise Your name. For You have worked wonders—plans formed long ago—in perfect faithfulness.",
    ref: "Isaiah 25:1",
    marked: "O LORD, You are my God! I will exalt You; __I will praise Your name__. For You have worked ((wonders))—plans formed long ago—==in perfect faithfulness==.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 238 - Thu Aug 26
  {
    text: "“The LORD is my portion,” says my soul, “therefore I will hope in Him.”",
    ref: "Lamentations 3:24",
    marked: "“++The LORD is my portion++,” says my soul, “==therefore I will hope in Him==.”",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 239 - Fri Aug 27
  {
    text: "“If You can?” echoed Jesus. “All things are possible to him who believes!”",
    ref: "Mark 9:23",
    marked: "“If You can?” echoed Jesus. “++All things are possible to him who believes!++”",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 240 - Sat Aug 28
  {
    text: "This is my comfort in affliction, that Your promise has given me life.",
    ref: "Psalm 119:50",
    marked: "This is my ((comfort)) in affliction, that ==Your promise has given me life==.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 241 - Sun Aug 29
  {
    text: "I have set the LORD always before me. Because He is at my right hand, I will not be shaken.",
    ref: "Psalm 16:8",
    marked: "[[I have set the LORD always before me]]. Because He is at my right hand, ==I will not be shaken==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 242 - Mon Aug 30
  {
    text: "I sought the LORD, and He answered me; He delivered me from all my fears.",
    ref: "Psalm 34:4",
    marked: "I ((sought)) the LORD, and He answered me; ==He delivered me from all my fears==.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 243 - Tue Aug 31
  {
    text: "The LORD redeems His servants, and none who take refuge in Him will be condemned.",
    ref: "Psalm 34:22",
    marked: "The LORD ((redeems)) His servants, and ==none who take refuge in Him will be condemned==.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 244 - Wed Sep 1
  {
    voice: "voice/september.m4a",
    text: "Now if any of you lacks wisdom, he should ask God, who gives generously to all without finding fault, and it will be given to him.",
    ref: "James 1:5",
    marked: "Now if any of you lacks wisdom, [[he should ask God]], who gives generously to all without finding fault, and ==it will be given to him==.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 245 - Thu Sep 2
  {
    text: "For the LORD gives wisdom; from His mouth come knowledge and understanding.",
    ref: "Proverbs 2:6",
    marked: "For ++the LORD gives wisdom++; from His mouth come ((knowledge and understanding)).",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 246 - Fri Sep 3
  {
    text: "Wisdom is supreme; so acquire wisdom. And whatever you may acquire, gain understanding.",
    ref: "Proverbs 4:7",
    marked: "++Wisdom is supreme++; so acquire wisdom. And whatever you may acquire, [[gain understanding]].",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 247 - Sat Sep 4
  {
    text: "The fear of the LORD is the beginning of wisdom; all who follow His precepts gain rich understanding. His praise endures forever!",
    ref: "Psalm 111:10",
    marked: "++The fear of the LORD is the beginning of wisdom++; all who follow His precepts gain rich understanding. ((His praise)) endures forever!",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 248 - Sun Sep 5
  {
    text: "For wisdom is more precious than rubies, and nothing you desire compares with her.",
    ref: "Proverbs 8:11",
    marked: "For ==wisdom is more precious than rubies==, and nothing you desire compares with her.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 249 - Mon Sep 6
  {
    text: "Whatever you do, work at it with your whole being, as for the Lord and not for men.",
    ref: "Colossians 3:23",
    marked: "[[Whatever you do, work at it with your whole being, as for the Lord]] and not for men.",
    label: "Labor Day",
    frame: "gold",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 250 - Tue Sep 7
  {
    text: "I will instruct you and teach you the way you should go; I will give you counsel and watch over you.",
    ref: "Psalm 32:8",
    marked: "==I will instruct you and teach you the way you should go==; I will give you ((counsel)) and watch over you.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 251 - Wed Sep 8
  {
    text: "Therefore everyone who hears these words of Mine and acts on them is like a wise man who built his house on the rock.",
    ref: "Matthew 7:24",
    marked: "Therefore everyone who [[hears these words of Mine and acts on them]] is ==like a wise man who built his house on the rock==.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 252 - Thu Sep 9
  {
    text: "Who is wise and understanding among you? Let him show it by his good conduct, by deeds done in the humility that comes from wisdom.",
    ref: "James 3:13",
    marked: "__Who is wise and understanding among you?__ Let him show it by his good conduct, by deeds done in the ((humility)) that comes from wisdom.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 253 - Fri Sep 10
  {
    text: "However, when the Spirit of truth comes, He will guide you into all truth.",
    ref: "John 16:13a",
    marked: "However, when ((the Spirit of truth)) comes, ==He will guide you into all truth==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 254 - Sat Sep 11
  {
    text: "Pay careful attention, then, to how you walk, not as unwise but as wise, redeeming the time, because the days are evil.",
    ref: "Ephesians 5:15-16",
    marked: "[[Pay careful attention, then, to how you walk]], not as unwise but as wise, ((redeeming the time)), because ~~the days are evil~~.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 255 - Sun Sep 12
  {
    text: "Teach me to do Your will, for You are my God. May Your good Spirit lead me on level ground.",
    ref: "Psalm 143:10",
    marked: "[[Teach me to do Your will]], for You are my God. ==May Your good Spirit lead me on level ground==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 256 - Mon Sep 13
  {
    text: "Let the word of Christ richly dwell within you as you teach and admonish one another with all wisdom, and as you sing psalms, hymns, and spiritual songs with gratitude in your hearts to God.",
    ref: "Colossians 3:16",
    marked: "[[Let the word of Christ richly dwell within you]] as you teach and admonish one another with ((all wisdom)), and as you sing psalms, hymns, and spiritual songs __with gratitude in your hearts to God__.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 257 - Tue Sep 14
  {
    text: "Blessed is the man who finds wisdom, the man who acquires understanding.",
    ref: "Proverbs 3:13",
    marked: "==Blessed is the man who finds wisdom==, the man who acquires ((understanding)).",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 258 - Wed Sep 15
  {
    text: "A man’s heart plans his course, but the LORD determines his steps.",
    ref: "Proverbs 16:9",
    marked: "A man’s heart ((plans his course)), but ++the LORD determines his steps++.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 259 - Thu Sep 16
  {
    text: "Many plans are in a man’s heart, but the purpose of the LORD will prevail.",
    ref: "Proverbs 19:21",
    marked: "~~Many plans are in a man’s heart~~, but ++the purpose of the LORD will prevail++.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 260 - Fri Sep 17
  {
    text: "Train up a child in the way he should go, and when he is old he will not depart from it.",
    ref: "Proverbs 22:6",
    marked: "[[Train up a child in the way he should go]], and when he is old ==he will not depart from it==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 261 - Sat Sep 18
  {
    text: "By wisdom a house is built and by understanding it is established; through knowledge its rooms are filled with every precious and beautiful treasure.",
    ref: "Proverbs 24:3-4",
    marked: "<<By wisdom a house is built>> and by understanding it is established; through knowledge its rooms are filled with every ((precious and beautiful treasure)).",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 262 - Sun Sep 19
  {
    text: "She watches over the affairs of her household and does not eat the bread of idleness.",
    ref: "Proverbs 31:27",
    marked: "==She watches over the affairs of her household== and does not eat ~~the bread of idleness~~.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 263 - Mon Sep 20
  {
    text: "To everything there is a season, and a time for every purpose under heaven.",
    ref: "Ecclesiastes 3:1",
    marked: "++To everything there is a season++, and ((a time for every purpose)) under heaven.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 264 - Tue Sep 21
  {
    text: "He has made everything beautiful in its time.",
    ref: "Ecclesiastes 3:11a",
    marked: "++He has made everything beautiful in its time++.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 265 - Wed Sep 22
  {
    text: "And whether you turn to the right or to the left, your ears will hear this command behind you: “This is the way. Walk in it.”",
    ref: "Isaiah 30:21",
    marked: "And whether you turn to the right or to the left, your ears will hear this command ((behind you)): “==This is the way. Walk in it.==”",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 266 - Thu Sep 23
  {
    text: "Once again, Jesus spoke to the people and said, “I am the light of the world. Whoever follows Me will never walk in the darkness, but will have the light of life.”",
    ref: "John 8:12",
    marked: "Once again, Jesus spoke to the people and said, “++I am the light of the world++. Whoever follows Me will never walk in the darkness, but ==will have the light of life==.”",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 267 - Fri Sep 24
  {
    text: "Jesus answered, I am the way and the truth and the life. No one comes to the Father except through Me.",
    ref: "John 14:6",
    marked: "Jesus answered, ++I am the way and the truth and the life++. No one comes to ((the Father)) except through Me.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 268 - Sat Sep 25
  {
    text: "Ask, and it will be given to you; seek, and you will find; knock, and the door will be opened to you.",
    ref: "Matthew 7:7",
    marked: "<<Ask, and it will be given to you; seek, and you will find; knock, and the door will be opened to you>>.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 269 - Sun Sep 26
  {
    text: "In the same way, let your light shine before men, that they may see your good deeds and glorify your Father in heaven.",
    ref: "Matthew 5:16",
    marked: "In the same way, [[let your light shine before men]], that they may see your good deeds and ((glorify your Father)) in heaven.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 270 - Mon Sep 27
  {
    text: "O, the depth of the riches of the wisdom and knowledge of God! How unsearchable are His judgments, and untraceable His ways!",
    ref: "Romans 11:33",
    marked: "O, ((the depth of the riches)) of the wisdom and knowledge of God! __How unsearchable are His judgments__, and untraceable His ways!",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 271 - Tue Sep 28
  {
    text: "The steps of a man are ordered by the LORD who takes delight in his journey.",
    ref: "Psalm 37:23",
    marked: "==The steps of a man are ordered by the LORD== who takes ((delight)) in his journey.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 272 - Wed Sep 29
  {
    text: "But the wisdom from above is first of all pure, then peace-loving, gentle, accommodating, full of mercy and good fruit, impartial, and sincere.",
    ref: "James 3:17",
    marked: "But the ((wisdom from above)) is first of all <<pure, then peace-loving, gentle, accommodating>>, ==full of mercy and good fruit==, impartial, and sincere.",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 273 - Thu Sep 30
  {
    text: "So teach us to number our days, that we may present a heart of wisdom.",
    ref: "Psalm 90:12",
    marked: "So [[teach us to number our days]], that we may present a heart of ((wisdom)).",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 274 - Fri Oct 1
  {
    voice: "voice/october.m4a",
    text: "For it is by grace you have been saved through faith, and this not from yourselves; it is the gift of God, not by works, so that no one can boast.",
    ref: "Ephesians 2:8-9",
    marked: "For ++it is by grace you have been saved through faith++, and this not from yourselves; ==it is the gift of God==, not by works, ~~so that no one can boast~~.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 275 - Sat Oct 2
  {
    text: "And God is able to make all grace abound to you, so that in all things, at all times, having all that you need, you will abound in every good work.",
    ref: "2 Corinthians 9:8",
    marked: "And ==God is able to make all grace abound to you==, so that in all things, at all times, having all that you need, you will abound in ((every good work)).",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 276 - Sun Oct 3
  {
    text: "Let us then approach the throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need.",
    ref: "Hebrews 4:16",
    marked: "Let us then [[approach the throne of grace with confidence]], so that we may receive mercy and ==find grace to help us in our time of need==.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 277 - Mon Oct 4
  {
    text: "But because of His great love for us, God, who is rich in mercy, made us alive with Christ even when we were dead in our trespasses. It is by grace you have been saved!",
    ref: "Ephesians 2:4-5",
    marked: "But because of His great love for us, God, who is ((rich in mercy)), ==made us alive with Christ== even when we were dead in our trespasses. ++It is by grace you have been saved++!",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 278 - Tue Oct 5
  {
    text: "But God proves His love for us in this: While we were still sinners, Christ died for us.",
    ref: "Romans 5:8",
    marked: "But God ((proves His love)) for us in this: ++While we were still sinners, Christ died for us++.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 279 - Wed Oct 6
  {
    text: "Therefore, there is now no condemnation for those who are in Christ Jesus.",
    ref: "Romans 8:1",
    marked: "Therefore, ++there is now no condemnation++ for those who are ((in Christ Jesus)).",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 280 - Thu Oct 7
  {
    text: "For sin shall not be your master, because you are not under law, but under grace.",
    ref: "Romans 6:14",
    marked: "For ==sin shall not be your master==, because you are not under law, but under ((grace)).",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 281 - Fri Oct 8
  {
    text: "From His fullness we have all received grace upon grace.",
    ref: "John 1:16",
    marked: "From ((His fullness)) we have all received ==grace upon grace==.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 282 - Sat Oct 9
  {
    text: "The LORD is compassionate and gracious, slow to anger, abounding in loving devotion.",
    ref: "Psalm 103:8",
    marked: "__The LORD is compassionate and gracious__, ((slow to anger)), abounding in loving devotion.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 283 - Sun Oct 10
  {
    text: "As far as the east is from the west, so far has He removed our transgressions from us.",
    ref: "Psalm 103:12",
    marked: "As far as the east is from the west, ++so far has He removed our transgressions from us++.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 284 - Mon Oct 11
  {
    text: "Be merciful, just as your Father is merciful.",
    ref: "Luke 6:36",
    marked: "[[Be merciful]], ++just as your Father is merciful++.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 285 - Tue Oct 12
  {
    text: "Have mercy on me, O God, according to Your loving devotion; according to Your great compassion, blot out my transgressions.",
    ref: "Psalm 51:1",
    marked: "[[Have mercy on me, O God]], according to Your loving devotion; according to Your ((great compassion)), ~~blot out my transgressions~~.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 286 - Wed Oct 13
  {
    text: "For God did not send His Son into the world to condemn the world, but to save the world through Him.",
    ref: "John 3:17",
    marked: "For God did not send His Son into the world ~~to condemn the world~~, but ++to save the world through Him++.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 287 - Thu Oct 14
  {
    text: "He saved us, not by the righteous deeds we had done, but according to His mercy, through the washing of new birth and renewal by the Holy Spirit.",
    ref: "Titus 3:5",
    marked: "He saved us, ((not by the righteous deeds we had done)), but ==according to His mercy==, through the washing of new birth and __renewal by the Holy Spirit__.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 288 - Fri Oct 15
  {
    text: "Be kind and tenderhearted to one another, forgiving each other just as in Christ God forgave you.",
    ref: "Ephesians 4:32",
    marked: "[[Be kind and tenderhearted to one another]], forgiving each other ==just as in Christ God forgave you==.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 289 - Sat Oct 16
  {
    text: "Have mercy on me, O God, have mercy, for in You my soul takes refuge. In the shadow of Your wings I will take shelter until the danger has passed.",
    ref: "Psalm 57:1",
    marked: "Have mercy on me, O God, have mercy, for __in You my soul takes refuge__. ==In the shadow of Your wings I will take shelter== ~~until the danger has passed~~.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 290 - Sun Oct 17
  {
    text: "Who is a God like You, who pardons iniquity and passes over the transgression of the remnant of His inheritance—who does not retain His anger forever, because He delights in loving devotion?",
    ref: "Micah 7:18",
    marked: "Who is a God like You, who ((pardons iniquity)) and passes over the transgression of the remnant of His inheritance—who does not retain His anger forever, because ++He delights in loving devotion++?",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 291 - Mon Oct 18
  {
    text: "He has shown you, O man, what is good. And what does the LORD require of you but to act justly, to love mercy, and to walk humbly with your God?",
    ref: "Micah 6:8",
    marked: "He has shown you, O man, what is good. And ++what does the LORD require of you++ but <<to act justly, to love mercy, and to walk humbly with your God>>?",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 292 - Tue Oct 19
  {
    text: "“Come now, let us reason together,” says the LORD. Though your sins are like scarlet, they will be as white as snow; though they are as red as crimson, they will become like wool.",
    ref: "Isaiah 1:18",
    marked: "“[[Come now, let us reason together]],” says the LORD. ~~Though your sins are like scarlet~~, ==they will be as white as snow==; though they are as red as crimson, they will become like wool.",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 293 - Wed Oct 20
  {
    text: "Even if He causes grief, He will show compassion according to His abundant loving devotion.",
    ref: "Lamentations 3:32",
    marked: "~~Even if He causes grief~~, ==He will show compassion== according to His abundant loving devotion.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 294 - Thu Oct 21
  {
    text: "Then the LORD passed in front of Moses and called out: The LORD, the LORD God, is compassionate and gracious, slow to anger, abounding in loving devotion and faithfulness.",
    ref: "Exodus 34:6",
    marked: "Then the LORD passed in front of Moses and called out: The LORD, the LORD God, is <<compassionate and gracious, slow to anger, abounding in loving devotion and faithfulness>>.",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 295 - Fri Oct 22
  {
    text: "Bear with one another and forgive any complaint you may have against someone else. Forgive as the Lord forgave you.",
    ref: "Colossians 3:13",
    marked: "[[Bear with one another]] and forgive any complaint you may have against someone else. ++Forgive as the Lord forgave you++.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 296 - Sat Oct 23
  {
    text: "But if we walk in the light as He is in the light, we have fellowship with one another, and the blood of Jesus His Son cleanses us from all sin.",
    ref: "1 John 1:7",
    marked: "But if we [[walk in the light as He is in the light]], we have ((fellowship)) with one another, and ==the blood of Jesus His Son cleanses us from all sin==.",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 297 - Sun Oct 24
  {
    text: "The LORD is good to all; His compassion rests on all He has made.",
    ref: "Psalm 145:9",
    marked: "++The LORD is good to all++; ==His compassion rests on all He has made==.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 298 - Mon Oct 25
  {
    text: "And after you have suffered for a little while, the God of all grace, who has called you to His eternal glory in Christ, will Himself restore you, secure you, strengthen you, and establish you.",
    ref: "1 Peter 5:10",
    marked: "And ~~after you have suffered for a little while~~, ((the God of all grace)), who has called you to His eternal glory in Christ, will Himself <<restore you, secure you, strengthen you, and establish you>>.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 299 - Tue Oct 26
  {
    text: "But grow in the grace and knowledge of our Lord and Savior Jesus Christ.",
    ref: "2 Peter 3:18a",
    marked: "But [[grow in the grace and knowledge]] of our Lord and ((Savior)) Jesus Christ.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 300 - Wed Oct 27
  {
    text: "For the grace of God has appeared, bringing salvation to everyone.",
    ref: "Titus 2:11",
    marked: "For ==the grace of God has appeared==, bringing salvation to ((everyone)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 301 - Thu Oct 28
  {
    text: "And my God will supply all your needs according to His glorious riches in Christ Jesus.",
    ref: "Philippians 4:19",
    marked: "And ==my God will supply all your needs== according to His ((glorious riches)) in Christ Jesus.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 302 - Fri Oct 29
  {
    text: "In Him we have redemption through His blood, the forgiveness of our trespasses, according to the riches of His grace.",
    ref: "Ephesians 1:7",
    marked: "In Him we have ((redemption)) through His blood, ==the forgiveness of our trespasses==, according to the riches of His grace.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 303 - Sat Oct 30
  {
    text: "If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.",
    ref: "1 John 1:9",
    marked: "[[If we confess our sins]], ==He is faithful and just to forgive us our sins== and to ((cleanse)) us from all unrighteousness.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 304 - Sun Oct 31
  {
    text: "Mercy, peace, and love be multiplied to you.",
    ref: "Jude 1:2",
    marked: "<<Mercy, peace, and love>> be multiplied to you.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 305 - Mon Nov 1
  {
    voice: "voice/november.m4a",
    text: "It is good to praise the LORD, and to sing praises to Your name, O Most High.",
    ref: "Psalm 92:1",
    marked: "It is ((good)) [[to praise the LORD]], and to sing praises to Your name, O Most High.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 306 - Tue Nov 2
  {
    text: "Give thanks in every circumstance, for this is God’s will for you in Christ Jesus.",
    ref: "1 Thessalonians 5:18",
    marked: "[[Give thanks in every circumstance]], for ++this is God’s will for you++ in Christ Jesus.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 307 - Wed Nov 3
  {
    text: "And whatever you do, in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through Him.",
    ref: "Colossians 3:17",
    marked: "And ((whatever you do)), in word or deed, [[do it all in the name of the Lord Jesus]], __giving thanks to God the Father__ through Him.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 308 - Thu Nov 4
  {
    text: "Let us enter His presence with thanksgiving; let us make a joyful noise to Him in song.",
    ref: "Psalm 95:2",
    marked: "[[Let us enter His presence with thanksgiving]]; let us make a ((joyful noise)) to Him in song.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 309 - Fri Nov 5
  {
    text: "Give thanks to the LORD, call upon His name; make known His deeds among the nations.",
    ref: "Psalm 105:1",
    marked: "[[Give thanks to the LORD]], ((call upon His name)); make known His deeds among the nations.",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 310 - Sat Nov 6
  {
    text: "How can I repay the LORD for all His goodness to me?",
    ref: "Psalm 116:12",
    marked: "__How can I repay the LORD__ for all His ((goodness)) to me?",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 311 - Sun Nov 7
  {
    text: "Bless the LORD, O my soul, and do not forget all His kind deeds.",
    ref: "Psalm 103:2",
    marked: "[[Bless the LORD, O my soul]], and ~~do not forget all His kind deeds~~.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 312 - Mon Nov 8
  {
    text: "Through Jesus, therefore, let us continually offer to God a sacrifice of praise, the fruit of lips that confess His name.",
    ref: "Hebrews 13:15",
    marked: "Through Jesus, therefore, [[let us continually offer to God a sacrifice of praise]], ((the fruit of lips)) that confess His name.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 313 - Tue Nov 9
  {
    text: "My soul is satisfied as with the richest of foods; with joyful lips my mouth will praise You.",
    ref: "Psalm 63:5",
    marked: "My soul is ((satisfied)) as with the richest of foods; __with joyful lips my mouth will praise You__.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 314 - Wed Nov 10
  {
    text: "I will bless the LORD at all times; His praise will always be on my lips.",
    ref: "Psalm 34:1",
    marked: "__I will bless the LORD at all times__; His praise will ((always)) be on my lips.",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 315 - Thu Nov 11
  {
    text: "But thanks be to God, who always leads us triumphantly as captives in Christ and through us spreads everywhere the fragrance of the knowledge of Him.",
    ref: "2 Corinthians 2:14",
    marked: "But ++thanks be to God++, ==who always leads us triumphantly== as captives in Christ and through us spreads everywhere the ((fragrance)) of the knowledge of Him.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 316 - Fri Nov 12
  {
    text: "I will thank the LORD for His righteousness and sing praise to the name of the LORD Most High.",
    ref: "Psalm 7:17",
    marked: "__I will thank the LORD for His righteousness__ and sing praise to the name of the LORD ((Most High)).",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 317 - Sat Nov 13
  {
    text: "First, I thank my God through Jesus Christ for all of you, because your faith is being proclaimed all over the world.",
    ref: "Romans 1:8",
    marked: "First, __I thank my God through Jesus Christ for all of you__, because ((your faith)) is being proclaimed all over the world.",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 318 - Sun Nov 14
  {
    text: "We give thanks to You, O God; we give thanks, for Your Name is near. The people declare Your wondrous works.",
    ref: "Psalm 75:1",
    marked: "++We give thanks to You, O God++; we give thanks, for ((Your Name is near)). The people declare Your wondrous works.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 319 - Mon Nov 15
  {
    text: "Blessing and glory and wisdom and thanks and honor and power and strength be to our God forever and ever!",
    ref: "Revelation 7:12b",
    marked: "<<Blessing and glory and wisdom and thanks and honor and power and strength>> be to our God ((forever and ever))!",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 320 - Tue Nov 16
  {
    text: "Sing to the LORD, bless His name; proclaim His salvation day after day.",
    ref: "Psalm 96:2",
    marked: "[[Sing to the LORD]], bless His name; proclaim His salvation ((day after day)).",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 321 - Wed Nov 17
  {
    text: "Hallelujah! How good it is to sing praises to our God, how pleasant and lovely to praise Him!",
    ref: "Psalm 147:1",
    marked: "Hallelujah! ++How good it is to sing praises to our God++, how ((pleasant and lovely)) to praise Him!",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 322 - Thu Nov 18
  {
    text: "Every day I will bless You, and I will praise Your name forever and ever.",
    ref: "Psalm 145:2",
    marked: "++Every day I will bless You++, and I will praise Your name ((forever and ever)).",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 323 - Fri Nov 19
  {
    text: "I know how to live humbly, and I know how to abound. In any and every situation I have learned the secret of being filled and being hungry, of having plenty and having need.",
    ref: "Philippians 4:12",
    marked: "I know how to live humbly, and I know how to abound. In any and ((every situation)) ++I have learned the secret++ of being filled and being hungry, of having plenty and having need.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 324 - Sat Nov 20
  {
    text: "Let everything that has breath praise the LORD! Hallelujah!",
    ref: "Psalm 150:6",
    marked: "++Let everything that has breath praise the LORD++! Hallelujah!",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 325 - Sun Nov 21
  {
    text: "Magnify the LORD with me; let us exalt His name together.",
    ref: "Psalm 34:3",
    marked: "[[Magnify the LORD with me]]; let us exalt His name ((together)).",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 326 - Mon Nov 22
  {
    text: "I thank my God every time I remember you.",
    ref: "Philippians 1:3",
    marked: "==I thank my God every time I remember you==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 327 - Tue Nov 23
  {
    text: "Devote yourselves to prayer, being watchful and thankful.",
    ref: "Colossians 4:2",
    marked: "[[Devote yourselves to prayer]], being watchful and ((thankful)).",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 328 - Wed Nov 24
  {
    text: "Thanks be to God for His indescribable gift!",
    ref: "2 Corinthians 9:15",
    marked: "++Thanks be to God for His indescribable gift++!",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 329 - Thu Nov 25
  {
    text: "Enter His gates with thanksgiving and His courts with praise; give thanks to Him and bless His name.",
    ref: "Psalm 100:4",
    marked: "[[Enter His gates with thanksgiving]] and His courts with praise; give thanks to Him and ((bless His name)).",
    label: "Happy Thanksgiving",
    frame: "gold",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 330 - Fri Nov 26
  {
    text: "Therefore, since we are receiving an unshakable kingdom, let us be filled with gratitude, and so worship God acceptably with reverence and awe.",
    ref: "Hebrews 12:28",
    marked: "Therefore, since we are receiving ==an unshakable kingdom==, let us be filled with ((gratitude)), and so worship God acceptably with reverence and awe.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 331 - Sat Nov 27
  {
    text: "Every good and perfect gift is from above, coming down from the Father of the heavenly lights, with whom there is no change or shifting shadow.",
    ref: "James 1:17",
    marked: "++Every good and perfect gift is from above++, coming down from the Father of the heavenly lights, with whom there is ((no change or shifting shadow)).",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 332 - Sun Nov 28
  {
    text: "When you eat and are satisfied, you are to bless the LORD your God for the good land that He has given you.",
    ref: "Deuteronomy 8:10",
    marked: "When you eat and are satisfied, you are to [[bless the LORD your God]] for ((the good land)) that He has given you.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 333 - Mon Nov 29
  {
    text: "Come and listen, all you who fear God, and I will declare what He has done for me.",
    ref: "Psalm 66:16",
    marked: "[[Come and listen]], all you who fear God, and __I will declare what He has done for me__.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 334 - Tue Nov 30
  {
    text: "You are my God, and I will give You thanks. You are my God, and I will exalt You.",
    ref: "Psalm 118:28",
    marked: "++You are my God++, and I will give You thanks. You are my God, and I will ((exalt)) You.",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 335 - Wed Dec 1
  {
    voice: "voice/december.m4a",
    text: "“Behold, the virgin will be with child and will give birth to a son, and they will call Him Immanuel” (which means, “God with us”).",
    ref: "Matthew 1:23",
    marked: "“Behold, the virgin will be with child and will give birth to a son, and they will call Him ((Immanuel))” (which means, “++God with us++{*}”).",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 336 - Thu Dec 2
  {
    text: "The Light shines in the darkness, and the darkness has not overcome it.",
    ref: "John 1:5",
    marked: "++The Light shines in the darkness++, and ~~the darkness has not overcome it~~.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 337 - Fri Dec 3
  {
    text: "In Him was life, and that life was the light of men.",
    ref: "John 1:4",
    marked: "In Him was ((life)), and ==that life was the light of men==.",
    bg: "bg_19.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 338 - Sat Dec 4
  {
    text: "The Word became flesh and made His dwelling among us. We have seen His glory, the glory of the one and only Son from the Father, full of grace and truth.",
    ref: "John 1:14",
    marked: "++The Word became flesh and made His dwelling among us++. We have seen His glory, the glory of the one and only Son from the Father, ((full of grace and truth)).",
    bg: "bg_20.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 339 - Sun Dec 5
  {
    text: "“Comfort, comfort My people,” says your God.",
    ref: "Isaiah 40:1",
    marked: "“[[Comfort, comfort My people]],” says your God.",
    bg: "bg_21.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 340 - Mon Dec 6
  {
    text: "Therefore the Lord Himself will give you a sign: Behold, the virgin will be with child and give birth to a son, and will call Him Immanuel.",
    ref: "Isaiah 7:14",
    marked: "Therefore the Lord Himself will give you ((a sign)): Behold, the virgin will be with child and give birth to a son, and ==will call Him Immanuel==.",
    bg: "bg_22.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 341 - Tue Dec 7
  {
    text: "For unto us a child is born, unto us a son is given, and the government will be upon His shoulders. And He will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.",
    ref: "Isaiah 9:6",
    marked: "For ++unto us a child is born, unto us a son is given++, and the government will be upon His shoulders. And He will be called <<Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace>>.",
    bg: "bg_23.jpg",
    color: "#4f4220",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdf3d5", "#f7e6b0"],
  },
  // Day 342 - Wed Dec 8
  {
    text: "The people walking in darkness have seen a great light; on those living in the land of the shadow of death, a light has dawned.",
    ref: "Isaiah 9:2",
    marked: "~~The people walking in darkness~~ ==have seen a great light==; on those living in the land of the shadow of death, a light has dawned.",
    bg: "bg_24.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 343 - Thu Dec 9
  {
    text: "Then Mary said: My soul magnifies the Lord, and my spirit rejoices in God my Savior!",
    ref: "Luke 1:46-47",
    marked: "Then Mary said: __My soul magnifies the Lord__, and ==my spirit rejoices in God my Savior==!",
    bg: "bg_25.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 344 - Fri Dec 10
  {
    text: "So the angel told her, Do not be afraid, Mary, for you have found favor with God.",
    ref: "Luke 1:30",
    marked: "So the angel told her, ~~Do not be afraid, Mary~~, for ==you have found favor with God==.",
    bg: "bg_26.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 345 - Sat Dec 11
  {
    text: "For no word from God will ever fail.",
    ref: "Luke 1:37",
    marked: "For ++no word from God will ever fail++.",
    bg: "bg_27.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 346 - Sun Dec 12
  {
    text: "Blessed is she who has believed that the Lord’s word to her will be fulfilled.",
    ref: "Luke 1:45",
    marked: "==Blessed is she who has believed== that the Lord’s word to her will be ((fulfilled)).",
    bg: "bg_28.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 347 - Mon Dec 13
  {
    text: "But Mary treasured up all these things and pondered them in her heart.",
    ref: "Luke 2:19",
    marked: "But __Mary treasured up all these things__ and ((pondered)) them in her heart.",
    bg: "bg_01.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 348 - Tue Dec 14
  {
    text: "And she gave birth to her firstborn, a Son. She wrapped Him in swaddling cloths and laid Him in a manger, because there was no room for them in the inn.",
    ref: "Luke 2:7",
    marked: "And she gave birth to her firstborn, a Son. She wrapped Him in ((swaddling cloths)) and __laid Him in a manger__, because ~~there was no room for them in the inn~~.",
    bg: "bg_02.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 349 - Wed Dec 15
  {
    text: "“Glory to God in the highest, and on earth peace to men on whom His favor rests!”",
    ref: "Luke 2:14",
    marked: "“++Glory to God in the highest++, and ==on earth peace to men on whom His favor rests==!”",
    bg: "bg_03.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 350 - Thu Dec 16
  {
    text: "Cast all your anxiety on Him, because He cares for you.",
    ref: "1 Peter 5:7",
    marked: "[[Cast all your anxiety on Him]], because ==He cares for you==.",
    bg: "bg_04.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 351 - Fri Dec 17
  {
    text: "In the beginning was the Word, and the Word was with God, and the Word was God.",
    ref: "John 1:1",
    marked: "++In the beginning was the Word++, and the Word was with God, and ((the Word was God)).",
    bg: "bg_05.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 352 - Sat Dec 18
  {
    text: "I have come into the world as a light, so that no one who believes in Me should remain in darkness.",
    ref: "John 12:46",
    marked: "==I have come into the world as a light==, so that no one who believes in Me should ~~remain in darkness~~.",
    bg: "bg_06.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 353 - Sun Dec 19
  {
    text: "And this is the message we have heard from Him and announce to you: God is light, and in Him there is no darkness at all.",
    ref: "1 John 1:5",
    marked: "And this is the message we have heard from Him and announce to you: ++God is light++, and in Him there is ((no darkness at all)).",
    bg: "bg_07.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 354 - Mon Dec 20
  {
    text: "For God, who said, “Let light shine out of darkness,” made His light shine in our hearts to give us the light of the knowledge of the glory of God in the face of Jesus Christ.",
    ref: "2 Corinthians 4:6",
    marked: "For God, who said, “((Let light shine out of darkness)),” ==made His light shine in our hearts== to give us the light of the knowledge of the glory of God in ++the face of Jesus Christ++.",
    bg: "bg_08.jpg",
    color: "#5a3a22",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fdebd8", "#f7d9b8"],
  },
  // Day 355 - Tue Dec 21
  {
    text: "And this will be a sign to you: You will find a baby wrapped in swaddling cloths and lying in a manger.",
    ref: "Luke 2:12",
    marked: "And this will be ((a sign)) to you: You will find ==a baby wrapped in swaddling cloths and lying in a manger==.",
    bg: "bg_09.jpg",
    color: "#2d4350",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#dff0f7", "#c7e2ee"],
  },
  // Day 356 - Wed Dec 22
  {
    text: "Arise, shine, for your light has come, and the glory of the LORD rises upon you.",
    ref: "Isaiah 60:1",
    marked: "[[Arise, shine]], for ==your light has come==, and the glory of the LORD rises upon you.",
    bg: "bg_10.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 357 - Thu Dec 23
  {
    text: "You are the light of the world. A city on a hill cannot be hidden.",
    ref: "Matthew 5:14",
    marked: "++You are the light of the world++. A city on a hill ((cannot be hidden)).",
    bg: "bg_11.jpg",
    color: "#41335a",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#ece4f8", "#dccdf0"],
  },
  // Day 358 - Fri Dec 24
  {
    text: "The true Light, who gives light to everyone, was coming into the world.",
    ref: "John 1:9",
    marked: "++The true Light++, ==who gives light to everyone==, was coming into the world.",
    bg: "bg_12.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 359 - Sat Dec 25
  {
    text: "But the angel said to them, Do not be afraid! For behold, I bring you good news of great joy that will be for all the people: Today in the city of David a Savior has been born to you. He is Christ the Lord!",
    ref: "Luke 2:10-11",
    marked: "But the angel said to them, ~~Do not be afraid~~! For behold, I bring you ==good news of great joy== that will be for all the people: ++Today in the city of David a Savior has been born to you++. He is ((Christ the Lord))!",
    label: "Merry Christmas",
    frame: "gold",
    bg: "bg_christmas.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 360 - Sun Dec 26
  {
    text: "The shepherds returned, glorifying and praising God for all they had heard and seen, which was just as the angel had told them.",
    ref: "Luke 2:20",
    marked: "The shepherds returned, ((glorifying and praising God)) for all they had heard and seen, which was __just as the angel had told them__.",
    bg: "bg_13.jpg",
    color: "#5a2a33",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde3e3", "#f6cccc"],
  },
  // Day 361 - Mon Dec 27
  {
    text: "And Jesus grew in wisdom and stature, and in favor with God and man.",
    ref: "Luke 2:52",
    marked: "And Jesus grew <<in wisdom and stature, and in favor with God and man>>.",
    bg: "bg_14.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 362 - Tue Dec 28
  {
    text: "On coming to the house, they saw the Child with His mother Mary, and they fell down and worshiped Him. Then they opened their treasures and presented Him with gifts of gold and frankincense and myrrh.",
    ref: "Matthew 2:11",
    marked: "On coming to the house, they saw the Child with His mother Mary, and they fell down and ((worshiped Him)). Then they opened their treasures and presented Him with gifts of <<gold and frankincense and myrrh>>.",
    bg: "bg_15.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 363 - Wed Dec 29
  {
    text: "Bless the LORD, O my soul; all that is within me, bless His holy name.",
    ref: "Psalm 103:1",
    marked: "[[Bless the LORD, O my soul]]; all that is within me, bless ((His holy name)).",
    bg: "bg_16.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
  // Day 364 - Thu Dec 30
  {
    text: "May the LORD give you increase, both you and your children. May you be blessed by the LORD, the Maker of heaven and earth.",
    ref: "Psalm 115:14-15",
    marked: "==May the LORD give you increase==, both ((you and your children)). ++May you be blessed by the LORD++, the Maker of heaven and earth.",
    bg: "bg_17.jpg",
    color: "#4a3540",
    panel: "rgba(255, 252, 250, 0.82)",
    fade: ["#fde8ef", "#f6d5e3"],
  },
  // Day 365 - Fri Dec 31
  {
    text: "The grace of the Lord Jesus Christ, and the love of God, and the fellowship of the Holy Spirit be with all of you.",
    ref: "2 Corinthians 13:14",
    marked: "<<The grace of the Lord Jesus Christ, and the love of God, and the fellowship of the Holy Spirit>> ==be with all of you==.",
    bg: "bg_18.jpg",
    color: "#3f3a3d",
    panel: "rgba(255, 252, 250, 0.9)",
    fade: ["#f4f1ef", "#e6e1dd"],
  },
];
