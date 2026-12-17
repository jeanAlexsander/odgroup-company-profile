export const stories = [
  {
    slug:"digital-experience", title:"What makes a great digital experience in 2027?",
    date:"14 December 2026", topic:"Opinion, User Experience", mark:"2027",
    summary:"When a product can do almost anything, what should it do first? A closer look at the tiny decisions that help someone feel at home on a new screen.",
    body:"Start with the question someone brought with them. On a trail map it might be as simple as whether there is shade. A map that answers that before asking for a location is already useful. It gives someone a reason to share more.\n\nThe same principle applies at the other end of a task. After a booking, put the time, place and a way to change the date where they are easy to find. That last screen often becomes the first screen on the next visit.",
  },
  {
    slug:"working-in-motion", title:"The space between two screens",
    date:"2 December 2026", topic:"Motion, Design", mark:"↗",
    summary:"An animation can show how two ideas are connected. Here’s how we decide which parts of a screen should move and which should stay put.",
    body:"Take a row in a list that opens into a detail view. Keeping the title in view gives the reader a landmark while everything around it changes. Sliding the entire page away removes that landmark.\n\nWe sketch both states on paper first. Then we draw a line between each pair of matching elements. Usually one or two of those lines explain the whole transition.",
  },
  {
    slug:"editing-experience", title:"Designing the editing experience",
    date:"19 November 2026", topic:"Development, Content", mark:"Aa",
    summary:"A publishing tool is a product too. Sitting beside an editor for an afternoon can tell you more than a long list of feature requests.",
    body:"Ask someone to publish yesterday’s news again while you watch. Look for notes they keep outside the system and the places they stop to check a preview. Each pause points to a decision the interface could explain.\n\nA useful first change is to show the actual crop of an image next to its upload field. It saves a round trip to the preview every time someone changes a cover.",
  },
  {
    slug:"finding-a-route", title:"A better map starts with a walk",
    date:"6 November 2026", topic:"Research, Mobile", mark:"◎",
    summary:"Bright sunlight, one free hand and a patchy connection. The best place to review a trail app is out on the trail.",
    body:"On a desktop map, a junction is a neat meeting of lines. On the ground it can look like a wide patch of dirt with three faint tracks. A photograph of the sign can matter more than another line.\n\nWe bring those moments back to the studio as design constraints. The next prototype includes offline directions, larger targets and a clear way back to the last known position.",
  },
  {
    slug:"small-systems", title:"How small can a design system be?",
    date:"23 October 2026", topic:"Design Systems", mark:"✳",
    summary:"Start with the components that people keep rebuilding. A useful library can begin with a handful of carefully documented decisions.",
    body:"Pick one component used by two different teams. Compare the labels, empty states, keyboard behaviour and error messages. Agree on what both teams need and write it down beside a working example.\n\nThe first release should be small enough to adopt in a morning. The questions that come back from that first integration tell you what belongs in the second release.",
  },
  {
    slug:"speed", title:"What waiting feels like",
    date:"8 October 2026", topic:"Technology, UX", mark:"01",
    summary:"A quick response to a tap can make an uncertain wait easier. We look at how to communicate progress while real work happens.",
    body:"When a file is uploading, show its name immediately. Once the connection is ready, show the number of bytes transferred. If processing takes longer, name that step too.\n\nA useful progress indicator also tells someone what they can do next. Let them cancel, retry, or carry on editing without losing the work they just did.",
  },
];
export type Story = typeof stories[number];
