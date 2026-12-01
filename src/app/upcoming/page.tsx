import InteractiveEnvelope from "../components/InteractiveEnvelope";

export type UpcomingEventsProps = {
  title: string;
  category: number;
  date: string[];
  description: string;
  link?: [string, boolean];
};

const UpcomingEventsInfo: UpcomingEventsProps[] = [
  // {
  //   title: "Senior Sendoff",
  //   category: 1,
  //   date: ["Sat, Apr 25", "TBD", "6:30 P.M. - 8:30 P.M."],
  //   description: "Come to our heartfelt goodbye for our graduating seniors! RSVP ASAP!.",
  //   link: [
  //     "https://docs.google.com/forms/d/e/1FAIpQLSek79XYewRN-jnuOaizXhU2YklHJ9JRO_9UTUXOd1TlqB6vLw/viewform?usp=dialog",
  //     true,
  //   ],
  // }
  {
    title: "Circle Comp #3",
    category: 1,
    date: ["Wed, Dec 2", "Torre Lounge", "7:00 P.M. - 8:30 P.M."],
    description: "Pull up with your circle for a christmas social and gingerbread house making competition!",
    link: [
      "https://docs.google.com/forms/d/e/1FAIpQLSek79XYewRN-jnuOaizXhU2YklHJ9JRO_9UTUXOd1TlqB6vLw/viewform?usp=dialog",
      false,
    ],
  },
  {
    title: "Salvation Army Phil",
    category: 2,
    date: ["Sat, Dec 5", "4101 South Industrial Drive, Suite 200, Austin, TX 78744", "10:00 A.M. - 1:00 P.M."],
    description: "Come to our last phil of the semester to help out salvation army with gifts for children!",
    link: [
      "https://docs.google.com/forms/d/e/1FAIpQLSfUbzcIVD4DcnJieY0C7dibnjv3h3H3rwccUKIC6jNwwVkjcg/viewform?usp=dialog",
      true,
    ],
  }
];

const Page = () => {
  return (
    <div className="flex flex-col h-screen">
      <header className="bg-orange-500 text-white p-1 flex justify-between items-center">
        <div className="flex items-center">
          <img src="/api/placeholder/40/40" alt="Seva logo" className="mr-2 rounded-full" />
          <h1 className="text-2xl font-bold">Seva Charities</h1>
        </div>
        <button className="text-2xl">≡</button>
      </header>
      
      <div className="px-6 py-6 bg-orange-500 shadow-md flex justify-center items-center min-h-[88px]">
        <h2 className="text-3xl font-bold text-white flex items-center leading-relaxed mt-10">
          <span className="mr-2">✨</span>
          Coming Up!
          <span className="ml-2">🐘</span>
        </h2>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex h-full">
          {UpcomingEventsInfo.map((event, i) => (
            <div key={event.title + i} className="w-80 md:w-96 h-full flex-shrink-0 p-4">
              <InteractiveEnvelope {...event} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;