import pocketCollegeFootballLogo from "../assets/pocket-college-football.svg";

// the one project that gets the big panel at the top
export const FeaturedProject = {
  title: "Pocket College Football",
  blurb: "A football game I made with a friend.",
  href: "https://pocketcollegefootball.com/",
  cta: "Play it",
  logo: pocketCollegeFootballLogo,
};

// things that run right here on the site
export const ProjectsData = [
  {
    title: "Spotify Stats",
    blurb:
      "What I'm playing right now, plus my most-played tracks and artists, straight from the Spotify API.",
    href: "/projects/spotify",
    cta: "Listen in",
  },
  {
    title: "Tic Tac Toe",
    blurb:
      "Play against the minimax algorithm I wrote in C++. It searches the whole game tree, so it doesn't lose.",
    href: "/projects/tictactoe",
    cta: "Try to beat it",
  },
  {
    title: "Votify",
    blurb:
      "Everyone joins a session and nominates tracks, and the winners drop into the host's Spotify queue.",
    href: "/projects/votify",
    cta: "Start a session",
  },
];

// not projects you can try, just places to go
export const ElsewhereLinks = [
  { title: "Anim", note: "a venture I'm part of", href: "https://anim.llc/" },
  {
    title: "GitHub",
    note: "the rest of my code, including this site",
    href: "https://github.com/pattisonb/",
  },
];
