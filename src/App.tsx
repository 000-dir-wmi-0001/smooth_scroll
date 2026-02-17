import ThemedSection from "./components/ThemedSection";
import { useScrollController } from "./components/ScrollController";
// import ScrollableContent from "./components/ScrollableContent";

const App = () => {
  const scrollController = useScrollController();

  return (
    <main className="relative text-white">
      <ThemedSection
        id="section-a"
        title="Section A"
        frameCount={327}
        framePath={(i) => `/frames/A/${i}.webp`}
        scrollController={scrollController}
      />

      <ThemedSection
        id="section-b"
        title="Section B"
        frameCount={635}
        framePath={(i) => `/frames/B/${i}.webp`}
        scrollController={scrollController}
      />   
     {/* {users.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition"
          >
            <h2 className="text-lg font-semibold text-gray-800">
              {user.name}
            </h2>

            <p className="text-sm text-gray-600">
              {user.email}
            </p>

            <span
              className={`inline-block mt-3 px-3 py-1 text-xs font-medium rounded-full
                ${
                  user.role === "Admin"
                    ? "bg-red-100 text-red-600"
                    : user.role === "Editor"
                    ? "bg-blue-100 text-blue-600"
                    : "bg-green-100 text-green-600"
                }
              `}
            >
              {user.role}
            </span>
          </div>
        ))} */}
      {/* </ThemedSection> */}
      

      <ThemedSection
        id="section-c"
        title="Section C"
        frameCount={582}
        framePath={(i) => `/frames/C/${i}.webp`}
        scrollController={scrollController}
      />
    </main>
  );
};

export default App;

// import SectionImageSequence from "./components/sections/SectionImageSequence";

// const App: React.FC = () => {
//   return (
//     <main className="relative">
//       {/* 🔥 Background image sequence */}
//       <SectionImageSequence />

//       {/* Optional overlay for readability */}
//       <div className="fixed inset-0 bg-black/30 z-[1] pointer-events-none" />

//       {/* Foreground content */}
//       <div className="relative z-10 text-white">
//         <section className="min-h-screen flex items-center justify-center">
//           <div className="text-center px-6">
//             <h1 className="text-5xl font-bold mb-4">
//               Scroll Animation Background
//             </h1>
//             <p className="text-lg max-w-xl mx-auto">
//               Content scrolls normally while the background
//               image sequence reacts to page scroll.
//             </p>
//             <button className="mt-6 px-6 py-3 bg-white text-black rounded-lg">
//               Get Started
//             </button>
//           </div>
//         </section>

//         <section className="min-h-screen flex items-center justify-center bg-black/60">
//           <h2 className="text-4xl">Second Section</h2>
//         </section>

//         <section className="min-h-screen flex items-center justify-center">
//           <h2 className="text-4xl">Third Section</h2>
//         </section>
//       </div>
//     </main>
//   );
// };

// export default App;

// import SectionImageSequence from "./components/sections/SectionImageSequence";

// const App = () => {
//   return (
//     <main className="relative">
//       {/* Background animation */}
//       <SectionImageSequence />

//       {/* Foreground content */}
//       <div className="relative z-10 min-h-screen flex items-center justify-center">
//         <div className="text-center text-white px-6">
//           <h1 className="text-5xl font-bold mb-4">
//             Scroll Animation Background
//           </h1>
//           <p className="text-lg max-w-xl mx-auto">
//             This content is rendered above the canvas image sequence.
//             Scroll to see the background animate smoothly.
//           </p>
//           <button className="mt-6 px-6 py-3 bg-white text-black rounded-lg">
//             Get Started
//           </button>
//         </div>
//       </div>

//       {/* More sections */}
//       <section className="relative z-10 min-h-screen bg-black/60 flex items-center justify-center text-white">
//         <h2 className="text-4xl">Second Section</h2>
//       </section>
//     </main>
//   );
// };

// export default App;

// // // import SectionVideo from "./components/sections/SectionVideo";

// // import SectionImageSequence from "./components/sections/SectionImageSequence";

// // function App() {
// //   return (
// //     <>
// //       {/* <SectionVideo/> */}
// //       <SectionImageSequence />
// //     </>
// //   );
// // }

// // export default App;
