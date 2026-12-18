import Image from 'next/image';
import * as styles from './Form.module.scss';
import EmailForm from './EmailForm';
import AnimatedSection from '@/lib/AnimatedSection';

const Form = ({ data }) => {
  return (
    <section id="contact" className={styles.form}>
      <div className="container green">
        <AnimatedSection className={styles.form__content}>
          <div className={styles.form__wrap}>
            <div className={styles.form__wrapLeft}>
              <h2
                dangerouslySetInnerHTML={{ __html: data?.title }}
                className={styles.form__title}
              />
              <p className={styles.form__subtitle}>{data?.subtitle}</p>
              <Image
                src={'/images/form-leaves.png'}
                alt="form"
                width={224}
                height={200}
                className={styles.form__wrapLeftLeaves}
              />
              <Image
                src={'/images/leave1.png'}
                alt="form"
                width={114}
                height={65}
                className={styles.form__wrapLeftLeaves1}
              />
              <Image
                src={'/images/leave2.png'}
                alt="form"
                width={83}
                height={41}
                className={styles.form__wrapLeftLeaves2}
              />
              <Image
                src={'/images/form-plate.png'}
                alt="form"
                width={209}
                height={211}
                className={styles.form__wrapLeftPlate}
              />
            </div>
            <div className={styles.form__wrapRight}>
              <div className={styles.form__wrapRightFormBox}>
                <h3 className={styles.form__wrapRightFormBoxTitle}>
                  {data?.formTitle}
                </h3>
                <EmailForm data={data} />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Form;
