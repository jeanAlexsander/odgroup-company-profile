import { Footer } from "../footer";
import { FilteredWork } from "./filter";
import { HeroTitle } from "./interactions";

export default function Work() {
  return (
    <>
      <main id="work-hero">
        <HeroTitle />
        <FilteredWork />
      </main>
      <Footer />
    </>
  );
}
