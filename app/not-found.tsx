import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-4 text-center">
      <div>
        <p className="eyebrow mb-4">Erro 404</p>
        <h1 className="text-h2 mb-6">
          Página <span className="serif-accent text-primary">não encontrada</span>.
        </h1>
        <Link href="/" className="btn btn-primary">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
