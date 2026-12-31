export default function LoadingAnimation() {
  return (
    <section className="grid min-h-[calc(100vh-8rem)] place-content-center">
      <div className="text-center">
        <div className="border-primary mx-auto h-16 w-16 animate-spin rounded-full border-4 border-dashed"></div>
        <h2 className="mt-4 text-zinc-900 dark:text-white">Loading</h2>
      </div>
    </section>
  );
}
