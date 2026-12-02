// ---------------------------------------------------------------
//  EDIT THIS FILE to make the gift yours.
//  Each playlist below becomes one book on the shelf, in order from
//  the far-left book to the far-right book (up to 10 books).
// ---------------------------------------------------------------
window.GIFT = {
  title: "Happy Birthday, Raza.",
  subtitle: "Everyone made you a playlist. Pick a book.",

  // true  = clicking a book starts its first song right away
  // false = the book only opens the tracklist; he picks a song himself
  autoplayFirstTrack: true,

  playlists: [
    {
      name: "Sam",                       // shown on the book and in the popup
      note: "Songs for long drives.",    // optional short message
      tracks: [
        // Easiest: just the file path. Name your files like
        //   "01 Song Title - Artist.mp3"
        // and the title and artist are worked out for you.
        "songs/demo/01 Little Tune - Demo Artist.wav",
        "songs/demo/02 Slow Waltz - Demo Artist.wav",
        // Or spell it out yourself:
        { file: "songs/demo/03 Bright Steps - Demo Artist.wav", title: "Bright Steps", artist: "Demo Artist" }
      ]
    },
    {
      name: "Jordan",
      note: "Turn this one up.",
      tracks: [
        "songs/demo/03 Bright Steps - Demo Artist.wav",
        "songs/demo/01 Little Tune - Demo Artist.wav"
      ]
    }
    // Add more like this (don't forget the comma after the previous one):
    // { name: "Riley", note: "", tracks: ["songs/riley/01 Song - Artist.mp3"] },
  ]
};
