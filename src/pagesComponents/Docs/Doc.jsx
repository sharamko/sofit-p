import { notFound } from 'next/navigation';
import * as styles from './Doc.module.scss';

const Doc = ({ data }) => {
  if (!data) {
    return notFound();
  }
  return (
    <main>
      <section className={styles.doc}>
        <h1>{data?.title}</h1>
        <p className={styles.doc__date}>
          {data?.lastUpdated} {data?.date}
        </p>
        <div
          className={styles.doc__content}
          dangerouslySetInnerHTML={{ __html: data?.text }}
        />
      </section>
    </main>
  );
};

export default Doc;
