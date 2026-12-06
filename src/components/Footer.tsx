import Container from "./Container";

export default function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-center justify-between gap-3 text-sm text-paper-dim md:flex-row">
        <p>
          © {new Date().getFullYear()} {name}. Dibangun dengan Next.js.
        </p>
        <a href="/admin" className="text-paper-dim/60 transition hover:text-accent">
          Admin
        </a>
      </Container>
    </footer>
  );
}
