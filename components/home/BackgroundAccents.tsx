export function BackgroundAccents() {
  return (
    <>
      <div className='pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] animate-floatSlow rounded-full bg-brand/20 blur-3xl motion-reduce:animate-none' />
      <div className='pointer-events-none absolute right-[-140px] top-44 h-[420px] w-[420px] animate-floatSlow rounded-full bg-accent/25 blur-3xl motion-reduce:animate-none' />
      <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.8)_0,_transparent_55%)] opacity-70' />
    </>
  );
}
