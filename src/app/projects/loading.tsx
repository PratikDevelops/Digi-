export default function Loading() {
  return (
    <main className="min-h-[60vh] bg-background-2 pt-[180px]">
      <div className="main-container">
        <div className="mx-auto h-10 max-w-[680px] animate-pulse rounded-[16px] bg-background-3" />
        <div className="mx-auto mt-5 h-5 max-w-[520px] animate-pulse rounded-full bg-background-3" />
      </div>
    </main>
  );
}
