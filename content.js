/*
  THIS IS THE ONLY FILE YOU NEED TO EDIT.

  Rules:
  - Change the words between the "quotation marks". Leave the quotation marks, commas and brackets.
  - To write a quotation mark inside your text, put a backslash first: \"like this\"
  - PHOTO: put the picture in the img folder, then copy a photo line and change the file name.
    File names must match exactly, including capitals. Use JPG or PNG, not HEIC.
  - CLIP: copy a clip line and paste in the new link.
  - YOUTUBE: the id is the part after v= in the video's link.
  - VIDEO: put an MP4 in a folder named video, then add a videos list to a section, like this:
      videos: [ { file: "dunk.mp4", caption: "Baseline dunk" }, ],
    Add still: "dunk.jpg" (also in the video folder) to pick the picture shown before it plays.
    Add tall: true for a video filmed with the phone upright.
  - To remove something, delete its whole line.
*/
const SITE = {

  name: "Donio Visuals",
  intro: "Matthew Donio is an emerging sports media professional working in live broadcast and video production.",
  mainPhoto: "shouldercam.jpg",
  email: "matthewjdonio@gmail.com",
  socials: [
    { name: "Instagram", link: "https://www.instagram.com/doniovisuals/" },
    { name: "X / Twitter", link: "https://x.com/MattDonio" },
    { name: "LinkedIn", link: "https://www.linkedin.com/in/matthew-donio-12a958438/" },
  ],

  pages: [

    /* ---------- SPORTS (the home page) ---------- */
    { id: "sports", menu: "Sports", sections: [

      { title: "Duquesne broadcasts",
      text: "I've been on the crew since August. The games air on ESPN+ and SportsNet Pittsburgh. I run camera, and I've also worked the TriCaster, 3Play replay and XPression graphics. I also run cable, set up before every show and strike everything after.",
      photos: [
        { file: "oncam-basketball.jpg", caption: "Basketball", describe: "Matt shooting courtside with a shoulder camera during a basketball timeout" },
        { file: "oncam-soccer.jpg", caption: "Soccer", describe: "Matt on the camera platform at a Duquesne soccer match" },
        { file: "football.jpg", caption: "Football, before kickoff", describe: "A JVC camera set up above the football field" },
        { file: "truck.jpg", caption: "TriCaster and 3Play", describe: "Switcher, replay controller and monitors in the production trailer" },
      ] },

      { title: "No. 9 on SportsCenter's Top 10",
      text: "Josh Smith's dunk against South Carolina State on November 28 made SportsCenter's Top 10. I was the under basket camera.",
      dark: true,
      videos: [
        { file: "sportscenter-top-10.mp4", still: "sportscenter-top-10.jpg", caption: "SportsCenter Top 10, No. 9" },
      ] },

      { title: "Clips",
      text: "Various clips that appeared on ESPN+ and SportsNet Pittsburgh.",
      videos: [
        { file: "football-touchdown.mp4", still: "football-touchdown.jpg", caption: "Touchdown vs. Rio Grande, September 26" },
        { file: "replay-washington-state-2.mp4", still: "replay-washington-state-2.jpg", tall: true, caption: "Dunk vs. Washington State, November 10" },
        { file: "replay-washington-state-1.mp4", still: "replay-washington-state-1.jpg", tall: true, caption: "Kerem Konan vs. Washington State, November 10" },
        { file: "replay-nov-7.mp4", still: "replay-nov-7.jpg", tall: true, caption: "Fast break vs. Central State, November 7" },
      ] },

      { title: "More on ESPN",
      text: "Clips ESPN posted from the South Carolina State game. These open on ESPN.",
      clips: [
        { name: "Josh Smith dunk", link: "https://www.espn.com/video/clip/_/id/50628316" },
        { name: "Yoav Berman and-1", link: "https://www.espn.com/video/clip/_/id/50628156" },
        { name: "Jackson Williams and-1", link: "https://www.espn.com/video/clip/_/id/50628462" },
        { name: "Noah Treadwell and-1 (South Carolina State)", link: "https://www.espn.com/video/clip/_/id/50628176" },
      ] },

      { title: "NCAA DIII volleyball championship",
      text: "I got thrown into a showrunner role I'd never done before. I ran the script and kept the PA announcer, video board show and live DJ all in sync. I also triggered the fan cams, worked with the camera operators on who to show, and handled setup and strike.",
      link: { name: "My LinkedIn post about it", link: "https://www.linkedin.com/feed/update/urn:li:activity:7534664738325032960/" },
      dark: true,
      photos: [
        { file: "volleyball-table.jpg", caption: "At the table during a semifinal on ESPN+", describe: "Matt on headset at the scorer's table during the Batten and WashU semifinal" },
        { file: "volleyball-board.jpg", caption: "The video board at UPMC Cooper Fieldhouse", describe: "Arena video board showing the 2026 DIII Women's Volleyball Championship logo" },
      ] },

    ] },

    /* ---------- JOURNALISM ---------- */
    { id: "journalism", menu: "Journalism", sections: [

      { title: "Journalism",
      text: "I started out writing for the HHS Advocate, my high school paper, and wrote for the Hammonton Gazette for two years. From there I made my way to the executive board of Duquesne Student Television, where I serve as News Producer." },

      { title: "The Tarence Guinyard case",
      text: "I was the first person to break the news that Duquesne guard Tarence Guinyard won his injunction against the NCAA. On3 and Busting Brackets both embedded my post in their stories. Eleven days earlier, I was the only journalist in the courtroom at his preliminary injunction hearing. I found out about it 45 minutes before it started, then ran a few blocks down the street to the courthouse to make it on time.",
      post: {
        name: "Matthew Donio", handle: "@MattDonio", date: "December 21, 2026",
        text: ["BREAKING NEWS", "Tarence Guinyard’s motion for a preliminary injunction has been GRANTED", "This is a developing story. More details coming soon."],
        photo: "court-order.png", describe: "The court order granting the injunction",
        stats: "8,250 views and 22 reposts in the first day",
        link: "https://x.com/MattDonio/status/2135092767986454661",
      },
      clips: [
        { name: "On3's story with my post", link: "https://www.on3.com/sites/pitt-sports-news/news/duquesne-star-tarence-guinyard-cleared-to-play-in-2026-27-season/", button: "Read" },
        { name: "Busting Brackets' story with my post", link: "https://bustingbrackets.com/duquesne-basketball-impact-of-all-10-pg-tarence-guinyard-now-eligible-to-play-before-a-10-play-basketball", button: "Read" },
        { name: "My follow-up on what the judge said", link: "https://x.com/MattDonio/status/2135109633681547456", button: "Read" },
      ] },

      { title: "My story from the courtroom",
      text: "I covered the December 10 hearing for DSTV. My posts about Guinyard keep blowing up.",
      link: { name: "See it on DSTV's Instagram", link: "https://www.instagram.com/duquesnetv/p/DgyqL9Plm-q/" },
      dark: true,
      slides: ["guinyard-1.png", "guinyard-2.png", "guinyard-3.png", "guinyard-4.png", "guinyard-5.png", "guinyard-6.png"],
      slidesDescribe: "DSTV article by Matthew Donio: Progress, but no ruling on Tarence Guinyard's eligibility case" },

      { title: "DUQ News",
      text: "DUQ News is DSTV's weekly news show. As News Producer, I report stories and help put the show together. This story is about the construction around campus for Pittsburgh Regional Transit's new University Line. I interviewed Melissa Rubin from PRT and Duquesne Police Chief Eric Holmes.",
      videos: [
        { file: "prt-story.mp4", still: "prt-story.jpg", caption: "My story on the University Line construction" },
      ],
      photos: [
        { file: "duqnews.jpg", caption: "In the control room for DUQ News", describe: "The control room during DUQ News with the On Air sign lit" },
      ] },

      { title: "High school documentaries",
      text: "Two of my short documentaries were selected for the Garden State Film Festival.",
      youtube: [
        { id: "SjbjJhlXbT4", photo: "legacy-on-the-lanes.jpg", title: "Legacy on the Lanes",
          text: "The story of the DiDonato Family Fun Center, a Hammonton spot for more than 73 years. Films were limited to 5 minutes and 15 seconds, credits included. 1st Runner Up for New Jersey Hometown Documentary Short at the 2026 Garden State Film Festival." },
      ],
      photos: [
        { file: "film-festival.jpg", caption: "With my 1st Runner Up award at the Garden State Film Festival, March 2026", describe: "Matt in a suit holding his Legacy on the Lanes award in front of Garden State Film Festival banners" },
      ],
      list: [
        { title: "World Champions: Hammonton Little League", text: "A short film about the Hammonton team that won the 1949 Little League World Series." },
      ] },

    ] },

    /* ---------- OTHER PROJECTS ---------- */
    { id: "other", menu: "Other projects", sections: [

      { title: "Duke After Dark",
      text: "Duke After Dark is a DSTV show we shoot in our own studio in front of a live audience. I'm responsible for the technical setup in the studio, and I direct the show from the control room.",
      photos: [
        { file: "dukeafterdark.jpg", caption: "The control room, where I direct the show", describe: "TriCaster switcher and monitors in the control room set up for Duke After Dark" },
        { file: "studio-audience.jpg", caption: "Seats out for the live studio audience", describe: "DSTV studio with cameras, a teleprompter and rows of audience chairs" },
        { file: "studio.jpg", caption: "The DSTV studio", describe: "The student television studio with cameras and lights" },
      ] },

      { title: "Halloween parade broadcast",
      text: "I ran a Halloween parade broadcast on the local public access cable TV station while I was in high school. Preparing for it and opening up equipment for the first time gave me a lot of new skills.",
      photos: [
        { file: "street.jpg", caption: "On the street in downtown Hammonton", describe: "Running a switcher from a folding table on the street at night" },
      ] },

    ] },

  ],

  about: {
    title: "About me",
    photo: "me.jpg",
    paragraphs: [
      "I'm originally from Hammonton, New Jersey. I'm a freshman at Duquesne studying sports information and media.",
      "I started Donio Visuals in 2024. Back home I shot football game film, events and videos for local businesses. Now, I'm working live D1 sports events with thousands of viewers.",
    ],
  },

  contact: {
    title: "Get in touch",
    text: "Email me or message me on any of these.",
  },

};
