interface ScrollProgressProps {
  scrollY: number;
}

export default function ScrollProgress({ scrollY }: ScrollProgressProps) {
  const documentHeight = typeof document !== 'undefined' ? document.documentElement.scrollHeight - window.innerHeight : 0;
  const scrolled = documentHeight > 0 ? (scrollY / documentHeight) * 100 : 0;

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50">
      <div
        className="h-full bg-primary transition-all duration-300"
        style={{ width: `${scrolled}%` }}
      ></div>
    </div>
  );
}
