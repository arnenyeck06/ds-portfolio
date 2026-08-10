export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 py-10 text-center text-sm text-muted">
        <p>Arne Nyeck Nyeck — Data Science & Data Engineering</p>
        <p className="text-mono text-xs text-muted/70">
          Built with Next.js & Tailwind CSS · deployed on Vercel
        </p>
      </div>
    </footer>
  );
}
