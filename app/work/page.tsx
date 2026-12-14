import { Effects } from "./effects";
import { FilteredWork } from "./filter";
import { Footer, HeroTitle } from "./interactions";

export default function Work() {
  return (
    <>
      <Effects />
      <main id="work-hero">
        <HeroTitle />
        <FilteredWork />
      </main>
      <Footer />
    </>
  );
}
