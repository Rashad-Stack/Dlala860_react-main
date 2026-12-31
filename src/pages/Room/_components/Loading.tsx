export default function Loading() {
  return (
    <section className="grid min-h-[calc(100vh-8rem)] place-content-center">
      <div className="text-center">
        <div className="border-primary mx-auto h-16 w-16 animate-spin rounded-full border-4 border-dashed"></div>
        <h2 className="mt-4 text-zinc-900 dark:text-white">Joining...</h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          Please wait while we connect you to the room.
        </p>
      </div>
    </section>
  );
}
