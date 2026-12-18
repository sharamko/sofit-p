import { getData } from '@/lib/getData';
import NotFountPage from '@/pagesComponents/NotFound/NotFountPage';
import React from 'react';

const NotFound = async () => {
  const document = await getData('en', 'not-found');

  return <NotFountPage data={document?.data} />;
};

export default NotFound;

export async function generateMetadata() {
  return {
    title: '404',
    description: 'Not Found',
  };
}
