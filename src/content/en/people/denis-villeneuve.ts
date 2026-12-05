import type { Person } from '../../types';

export default {
  id: 'denis-villeneuve',
  name: 'Denis Villeneuve',
  roles: ['director'],
  born: 1967,
  country: 'Canada',
  tagline: 'Humans as specks in vast spaces: cold architecture, backlit figures, haze and dust, and low-end rumble you feel in your chest.',
  summary:
    "Denis Villeneuve (born 1967 in Québec, Canada) began with French-language films at home: August 32nd on Earth (1998), Maelström (2000), Polytechnique (2009), shot in black and white about the 1989 shooting at Montréal's École Polytechnique, then Incendies (2010), nominated for the Oscar for Best Foreign Language Film. These films already held the seeds of his later style: slow pacing, violence observed from a distance, characters swallowed by landscape.\n\nFrom Prisoners (2013) on, he made films in the United States with top cinematographers: [[roger-deakins|Roger Deakins]] on Prisoners, Sicario (2015) and Blade Runner 2049 (2017), Bradford Young on Arrival (2016), Greig Fraser on Dune (2021) and Dune: Part Two (2024). With them, Villeneuve built a consistent grammar: [[extreme-wide-shot|extreme wide shots]] in which masses of architecture or terrain bear down on tiny human figures, [[silhouette|backlit silhouettes]], large empty areas of frame, haze and dust to diffuse the light, and a narrow, nearly monochrome palette for each world. Deakins and Fraser both won the cinematography Oscar for his films.\n\nHe tells stories through a sense of scale and pressure more than through fast cutting. The convoy crossing into Juárez in Sicario is seen in [[aerial-shot|aerial shots]] that make it tiny against the desert, while Jóhann Jóhannsson's score pounds like a heartbeat; the alien shell in Arrival is a dark mass hanging in the clouds. Low-frequency rumble and [[silence]] do the work that many action films hand to a driving score. Villeneuve belongs to no school, but he is the one who brought slow pacing and contemplation into Hollywood's big-budget filmmaking.",
  signature: [
    'Tiny figures before colossal masses: the scientists standing beneath the oval shell in Arrival, K walking among giant ruined statues in Las Vegas in Blade Runner 2049, minuscule columns of people on the dunes in Dune.',
    "Silhouettes at dusk: in Sicario, the tactical team descends into darkness against a sunset sky, reduced to outlines of bodies and weapons, one of Roger Deakins's most frequently cited frames.",
    'Thick atmosphere: fog, orange dust and snow in Blade Runner 2049 both diffuse the light and erase detail, turning space into nearly monochrome fields of color.',
    "Point of view through devices: the tunnel raid in Sicario alternates between night vision and thermal imaging, making the audience see through the soldiers' eyes in the dark.",
    'Infrared black and white: the scenes on Giedi Prime in Dune: Part Two were shot with a camera converted to record infrared; under the black sun, skin turns ghostly white and shadows look strange.',
  ],
  techniques: [
    {
      id: 'extreme-wide-shot',
      note: 'The extreme wide shot is the basic unit: architecture, desert or a sea of clouds fills nearly the whole frame, and a human being is just a small stroke.',
    },
    {
      id: 'silhouette',
      note: 'Characters are often reduced to dark outlines against the sky, a window or artificial light, hiding their faces to preserve mystery and menace.',
    },
    {
      id: 'negative-space',
      note: 'Empty space takes up most of the frame in Arrival and Dune, letting the space itself weigh down on the characters.',
    },
    {
      id: 'aerial-shot',
      note: 'Aerial shots in Sicario and Dune establish scale and give the feeling of being watched from above.',
    },
    {
      id: 'point-of-view',
      note: 'Sicario switches to night-vision and thermal-camera imagery to put the audience in the position of the soldiers in the tunnel.',
    },
    {
      id: 'monochromatic-color',
      note: 'One hue per world: the dusty orange of Las Vegas in Blade Runner 2049, the black and white of Giedi Prime in Dune: Part Two.',
    },
    {
      id: 'silence',
      note: 'Silence and low-frequency rumble replace a driving score, so tension seeps in gradually instead of exploding.',
    },
  ],
  keyFilms: [
    {
      film: 'Incendies',
      year: 2010,
      note: 'Cinematography: André Turpin. A family tragedy spanning a civil war in a Middle Eastern country, nominated for the Oscar for Best Foreign Language Film.',
    },
    {
      film: 'Prisoners',
      year: 2013,
      note: 'Cinematography: Roger Deakins. Rain, gray skies and dark interiors in a Pennsylvania town; tension sustained through slow pacing.',
    },
    {
      film: 'Sicario',
      year: 2015,
      note: 'Cinematography: Roger Deakins. The convoy into Juárez, the backlit sunset scene and the raid seen through thermal cameras; music by Jóhann Jóhannsson.',
    },
    {
      film: 'Arrival',
      year: 2016,
      note: 'Cinematography: Bradford Young. Soft, low-contrast light and fog around the shell; the time structure was built in the edit by Joe Walker.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      note: 'Cinematography: Roger Deakins, Oscar for Best Cinematography. Each zone has its own palette: rain-gray Los Angeles, dusty orange Las Vegas.',
    },
    {
      film: 'Dune',
      year: 2021,
      note: 'Cinematography: Greig Fraser, Oscar for Best Cinematography. The Arrakis desert was shot in Jordan and Abu Dhabi, epic scale with tiny human figures.',
    },
    {
      film: 'Dune: Part Two',
      year: 2024,
      note: 'Cinematography: Greig Fraser. The Giedi Prime scenes shot in infrared black and white; the battles on the sand set in extreme wide frames.',
    },
  ],
  schools: [],
  references: [
    { title: 'The Art and Soul of Blade Runner 2049', author: 'Tanya Lapointe', year: 2017, kind: 'book' },
    { title: 'The Art and Soul of Dune', author: 'Tanya Lapointe', year: 2020, kind: 'book' },
    { title: 'Denis Villeneuve', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Denis_Villeneuve' },
  ],
} satisfies Person;
