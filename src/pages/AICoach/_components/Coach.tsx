export default function Coach() {
  return (
    <section className="flex h-96 flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white shadow-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-tr from-blue-500 to-indigo-400 shadow-lg">
          <svg
            className="h-8 w-8 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 16h-1v-4h-1m1-4h.01M12 20a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">
          AI Coach Coming Soon
        </h2>
        <p className="max-w-md text-center text-gray-500">
          We’re working hard to bring you your personal AI Coach experience.
          <br />
          Stay tuned for updates and exciting features!
        </p>
        <button
          className="mt-4 rounded-md bg-linear-to-r from-blue-500 to-indigo-500 px-6 py-2 font-semibold text-white shadow transition hover:from-blue-600 hover:to-indigo-600"
          disabled
        >
          Notify Me
        </button>
      </div>
    </section>
  );
}

// return (
//   <section>
//     <div className="container mx-auto">
//       <div className="flex flex-col items-start gap-6 md:flex-row">
//         <AIChatList />
//         {/* <AIChatBot></AIChatBot> */}

//         <div className="flex w-[200px] flex-1 flex-col gap-6 md:w-96">
//           <Progress />
//           <DailyMotive />
//         </div>
//       </div>
//     </div>
//   </section>
// );
