import EventPageCard from "@/components/EventPageCard";
import ExploreBtn from "@/components/ExploreBtn";

const Page = async () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can't Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, Conferences, and more. All in one place.
      </p>

      <ExploreBtn />

      <EventPageCard />
    </section>
  );
};
export default Page;
