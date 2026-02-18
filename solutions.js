const listeningData = [
  // Pop
  {
    title: "Sunset Dreams",
    artist: "Luna Ray",
    genre: "pop",
    streams: 4200000,
    rating: 4.7,
    duration: 210,
  },
  {
    title: "Neon Lights",
    artist: "Luna Ray",
    genre: "pop",
    streams: 3800000,
    rating: 4.5,
    duration: 195,
  },
  {
    title: "City Hearts",
    artist: "Max Sterling",
    genre: "pop",
    streams: 5100000,
    rating: 4.6,
    duration: 225,
  },
  {
    title: "Dancing Shadows",
    artist: "Aria Chen",
    genre: "pop",
    streams: 2900000,
    rating: 4.4,
    duration: 200,
  },
  {
    title: "Summer Vibes",
    artist: "Aria Chen",
    genre: "pop",
    streams: 6200000,
    rating: 4.8,
    duration: 215,
  },

  // Rock
  {
    title: "Thunder Roads",
    artist: "The Rebels",
    genre: "rock",
    streams: 3400000,
    rating: 4.3,
    duration: 245,
  },
  {
    title: "Breaking Free",
    artist: "The Rebels",
    genre: "rock",
    streams: 4100000,
    rating: 4.5,
    duration: 230,
  },
  {
    title: "Electric Storm",
    artist: "Luna Ray",
    genre: "rock",
    streams: 2700000,
    rating: 4.2,
    duration: 255,
  },
  {
    title: "Midnight Run",
    artist: "Jake Rivers",
    genre: "rock",
    streams: 3900000,
    rating: 4.6,
    duration: 220,
  },
  {
    title: "Rebel Heart",
    artist: "Jake Rivers",
    genre: "rock",
    streams: 5200000,
    rating: 4.7,
    duration: 235,
  },

  // Hip-Hop
  {
    title: "Flow State",
    artist: "MC Dynamo",
    genre: "hip-hop",
    streams: 7800000,
    rating: 4.8,
    duration: 190,
  },
  {
    title: "Street Poet",
    artist: "MC Dynamo",
    genre: "hip-hop",
    streams: 6500000,
    rating: 4.6,
    duration: 205,
  },
  {
    title: "Golden Era",
    artist: "Lyric Master",
    genre: "hip-hop",
    streams: 4200000,
    rating: 4.4,
    duration: 210,
  },
  {
    title: "Rhythm & Truth",
    artist: "Lyric Master",
    genre: "hip-hop",
    streams: 5600000,
    rating: 4.7,
    duration: 198,
  },
  {
    title: "Urban Legends",
    artist: "Max Sterling",
    genre: "hip-hop",
    streams: 3800000,
    rating: 4.3,
    duration: 215,
  },

  // Electronic
  {
    title: "Digital Dreams",
    artist: "Synth Wave",
    genre: "electronic",
    streams: 5900000,
    rating: 4.5,
    duration: 188,
  },
  {
    title: "Neon Pulse",
    artist: "Synth Wave",
    genre: "electronic",
    streams: 6700000,
    rating: 4.7,
    duration: 192,
  },
  {
    title: "Cyber City",
    artist: "Aria Chen",
    genre: "electronic",
    streams: 4500000,
    rating: 4.4,
    duration: 205,
  },
  {
    title: "Future Beats",
    artist: "DJ Nova",
    genre: "electronic",
    streams: 8100000,
    rating: 4.9,
    duration: 195,
  },
  {
    title: "Voltage",
    artist: "DJ Nova",
    genre: "electronic",
    streams: 7200000,
    rating: 4.6,
    duration: 200,
  },

  // R&B
  {
    title: "Smooth Operator",
    artist: "Velvet Voice",
    genre: "r&b",
    streams: 3200000,
    rating: 4.5,
    duration: 220,
  },
  {
    title: "Midnight Groove",
    artist: "Velvet Voice",
    genre: "r&b",
    streams: 4600000,
    rating: 4.7,
    duration: 235,
  },
  {
    title: "Soul Fire",
    artist: "Luna Ray",
    genre: "r&b",
    streams: 2800000,
    rating: 4.3,
    duration: 210,
  },
  {
    title: "Love Language",
    artist: "Aria Chen",
    genre: "r&b",
    streams: 5400000,
    rating: 4.8,
    duration: 225,
  },
  {
    title: "Feel The Vibe",
    artist: "Max Sterling",
    genre: "r&b",
    streams: 3900000,
    rating: 4.4,
    duration: 215,
  },

  // Indie
  {
    title: "Whispering Pines",
    artist: "Forest Echo",
    genre: "indie",
    streams: 1900000,
    rating: 4.6,
    duration: 240,
  },
  {
    title: "Coffee Shop Tales",
    artist: "Forest Echo",
    genre: "indie",
    streams: 2100000,
    rating: 4.4,
    duration: 225,
  },
  {
    title: "Vintage Memories",
    artist: "The Wanderers",
    genre: "indie",
    streams: 1600000,
    rating: 4.2,
    duration: 235,
  },
  {
    title: "Paper Planes",
    artist: "The Wanderers",
    genre: "indie",
    streams: 2400000,
    rating: 4.5,
    duration: 220,
  },
  {
    title: "Golden Hour",
    artist: "Luna Ray",
    genre: "indie",
    streams: 3100000,
    rating: 4.7,
    duration: 215,
  },
];

//Task One

artistTotalStreams = listeningData.reduce((acc, song) => {
  if (!acc[song.artist]) {
    acc[song.artist] = 0;
  }
  acc[song.artist] += song.streams;
  return acc;
}, {});

const artistTiers = Object.entries(artistTotalStreams).map(
  ([artist, totalStreams]) => {
    let tier;
    if (totalStreams >= 10000000) {
      tier = "Platinum Tier";
    } else if (totalStreams >= 5000000) {
      tier = "Gold Tier";
    } else {
      tier = "Silver Tier";
    }
    return { artist, totalStreams, tier };
  },
);

document.getElementById("task1Answer").innerHTML = JSON.stringify(
  artistTiers,
  null,
  2,
);

//Task Two

const genrePerformance = Object.fromEntries(
  Object.entries(
    listeningData.reduce((acc, { genre, streams, rating }) => {
      acc[genre] = acc[genre] || { sumStreams: 0, sumRating: 0, count: 0 };
      acc[genre].sumStreams += streams;
      acc[genre].sumRating += rating;
      acc[genre].count++;
      return acc;
    }, {}),
  ).map(([genre, stats]) => {
    const avgStreams = stats.sumStreams / stats.count;
    const avgRating = stats.sumRating / stats.count;
    const engagementScore = (avgStreams / 1000000) * avgRating;

    return [
      genre,
      {
        avgStreams: avgStreams,
        avgRating: Number(avgRating.toFixed(2)),
        songCount: stats.count,
        engagementScore: Number(engagementScore.toFixed(2)),
      },
    ];
  }),
);

document.getElementById("task2Answer").innerHTML = JSON.stringify(
  genrePerformance,
  null,
  2,
);

//Task Three

const highestEngagement = listeningData.reduce((bestWindow, _, index) => {
  if (index > listeningData.length - 4) return bestWindow;
  const currentSlice = listeningData.slice(index, index + 4);
  const currentScore = currentSlice.reduce((sum, song) => {
    return sum + song.streams / 1000 + song.rating * 500;
  }, 0);
  if (!bestWindow || currentScore > bestWindow.totalScore) {
    return {
      startIndex: index,
      endIndex: index + 3,
      songs: currentSlice.map((song) => song.title),
      totalScore: currentScore,
    };
  }

  return bestWindow;
}, null);

document.getElementById("task3Answer").innerHTML = JSON.stringify(
  highestEngagement,
  null,
  2,
);

//Task Four

const genreDiverseArtists = Object.entries(
  listeningData.reduce((acc, { artist, genre, streams }) => {
    if (!acc[artist]) acc[artist] = {};
    if (!acc[artist][genre]) {
      acc[artist][genre] = { totalStreams: 0, songCount: 0 };
    }
    acc[artist][genre].totalStreams += streams;
    acc[artist][genre].songCount++;
    return acc;
  }, {}),
)
  .map(([artist, genresObj]) => {
    const genreNames = Object.keys(genresObj);

    const genreAverages = genreNames.map((genre) => ({
      genre,
      avg: genresObj[genre].totalStreams / genresObj[genre].songCount,
    }));

    const best = genreAverages.reduce((max, current) =>
      current.avg > max.avg ? current : max,
    );

    return {
      artist,
      genres: genreNames,
      genreCount: genreNames.length,
      bestGenre: best.genre,
      bestGenreAvgStreams: best.avg,
    };
  })
  .filter((artist) => artist.genreCount >= 3);

document.getElementById("task4Answer").innerHTML = JSON.stringify(
  genreDiverseArtists,
  null,
  2,
);

//Task Five

const optimizedPlaylist = listeningData
  .filter(
    (song) =>
      song.rating >= 4.3 &&
      song.streams >= 2000000 &&
      song.duration >= 180 &&
      song.duration <= 240,
  )
  .map((song) => ({
    title: song.title,
    artist: song.artist,
    qualityScore: Number((song.rating * 2 + song.streams / 500000).toFixed(2)),
  }))
  .sort((a, b) => b.qualityScore - a.qualityScore)
  .slice(0, 10);

console.log(optimizedPlaylist);

document.getElementById("task5Answer").innerHTML = JSON.stringify(
  optimizedPlaylist,
  null,
  2,
);
