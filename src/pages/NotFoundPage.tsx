import React from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';

const NotFoundPage: React.FC = () => (
  <PageIntro lines={['This page', 'has moved on.']}>
    The story continues elsewhere. Go to the{' '}
    <Link to="/" className="font-bold underline underline-offset-4">
      home page
    </Link>{' '}
    or{' '}
    <Link to="/work" className="font-bold underline underline-offset-4">
      see the work
    </Link>
    .
  </PageIntro>
);

export default NotFoundPage;
