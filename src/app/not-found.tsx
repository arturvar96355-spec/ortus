import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="text-5xl md:text-7xl">Такой страницы нет</h1>
      <p className="mx-auto mt-6 max-w-md text-lg text-muted">Возможно, ссылка устарела. Вернитесь на главную — там всё рядом.</p>
      <div className="mt-8"><ButtonLink href="/">На главную</ButtonLink></div>
    </section>
  );
}
