export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground text-center px-4">
      <h1 className="text-6xl font-serif text-primary mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-8 font-light">
        The page you are looking for does not exist.
      </p>
      <a 
        href="/" 
        className="px-8 py-3 bg-primary text-primary-foreground font-serif tracking-wider uppercase text-sm hover:bg-primary/90 transition-colors"
      >
        Return to Home
      </a>
    </div>
  );
}