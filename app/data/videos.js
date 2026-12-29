// To add a video, copy one block and change the details.
// The id is the part of the YouTube address after "watch?v=", "youtu.be/"
// or "shorts/". Name the channel that posted it, and do not call a video
// official unless the studio's own channel posted it.

export const videosNote =
  'These videos are from third-party sources on YouTube. This is an unofficial fan site and is not affiliated with the filmmakers, Lionsgate, or the video creators.';

export const videos = [
  {
    id: '19u-ZDXH_Jc',
    title: 'The Road to Resurrection: a making-of documentary',
    channel: 'Verité Vision',
  },
  {
    id: 'XczecXHqn1Q',
    title: 'A preview of The Resurrection of the Christ',
    channel: 'Verité Vision',
  },
  {
    id: 'bbrZ6TLLyV0',
    title: 'Mel Gibson explains why he is making the films',
    channel: 'Legions of Saints',
  },
  {
    id: 's3JwqPGkzfY',
    title: 'Why the Resurrection films took so long',
    channel: 'Legions of Saints',
  },
  {
    id: 'TsiDWh93t_Q',
    title: 'Mel Gibson on showing heaven and hell',
    channel: 'CBN News',
  },
];

export function watchUrl(id) {
  return `https://www.youtube.com/watch?v=${id}`;
}
