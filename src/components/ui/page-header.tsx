export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="page-header wrap">
      <h1>{title}</h1>
      <p className="lead">{description}</p>
    </header>
  );
}
