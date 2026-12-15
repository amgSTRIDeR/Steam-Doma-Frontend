import type { ReactNode } from 'react';
import Container from '../Container/Container';

interface DemoPageProps {
  readonly title: ReactNode;
  readonly notice: ReactNode;
}

export default function DemoPage({ title, notice }: DemoPageProps) {
  return (
    <section className="demo-page">
      <Container>
        <div className="demo-page__notice" role="status">
          <h1>{title}</h1>
          <p>{notice}</p>
        </div>
      </Container>
    </section>
  );
}
