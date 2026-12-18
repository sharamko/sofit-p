'use client';

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Link from 'next/link';

import styles from './Form.module.scss';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const schema = yup.object().shape({
  name: yup.string().required('Name required'),
  email: yup.string().required('Email required').email('Invalid email'),
  comment: yup.string(),
});

const EmailForm = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const adminEmail = data?.adminEmail;
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleFormSubmit = async (data) => {
    const form = new FormData();
    form.append('name', data?.name);
    form.append('email', data?.email);
    form.append('comment', data?.comment || '');
    form.append('agreement', data?.agreement || false);
    form.append('admin', adminEmail);

    try {
      setLoading(true);
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        body: form,
      });

      const result = await response.json();

      if (result.success) {
        reset();

        router.replace('/thanks?plan=inquiry');
      } else {
        alert(`Error: ${result.error}`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className={styles.form__inputBox}>
        <input
          type="text"
          id="name"
          placeholder={`${data?.name}*`}
          {...register('name')}
          className={`${errors.name ? styles.form__inputError : ''}`}
        />
        {errors.name && (
          <p className={styles.form__error}>{errors.name.message}</p>
        )}
      </div>

      <div className={styles.form__inputBox}>
        <input
          type="email"
          id="email"
          placeholder={`${data?.email}*`}
          {...register('email')}
          className={`${errors.email ? styles.form__inputError : ''}`}
        />
        {errors.email && (
          <p className={styles.form__error}>{errors.email.message}</p>
        )}
      </div>

      <div className={styles.form__inputBoxTextarea}>
        <textarea
          id="comment"
          placeholder={data?.message}
          {...register('comment')}
        />
      </div>

      <div className={styles.form__checkboxContainer}>
        <label className={styles.form__checkboxLabel}>
          <input
            type="checkbox"
            {...register('agreement')}
            className={styles.form__checkboxInput}
          />
          <span className={styles.form__checkboxCustom}></span>
          {data?.checkbox}
        </label>
      </div>

      <button
        disabled={loading}
        style={{
          opacity: loading ? 0.5 : 1,
        }}
        type="submit"
        className={styles.form__submitBtn}
      >
        {data?.btn}
      </button>

      <div className={styles.form__policy}>
        {data?.policy}{' '}
        <Link
          className={styles.form__policy_link}
          href={`/docs/${data?.policyLink?.url}` || '#'}
        >
          {data?.policyLink?.name}
        </Link>
      </div>
    </form>
  );
};

export default EmailForm;
