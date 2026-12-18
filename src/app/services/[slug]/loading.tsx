export default function Loading() {
  return (
    <main className="min-h-[60vh] bg-background-2 pt-[180px]">
      <div className="main-container">
        <div className="mx-auto h-8 w-48 animate-pulse rounded-full bg-background-3" />
        <div className="mx-auto mt-6 h-14 max-w-[700px] animate-pulse rounded-[16px] bg-background-3" />
      </div>
    </main>
  );
}
