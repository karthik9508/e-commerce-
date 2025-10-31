'use client';

import React from 'react';
import ErrorComponent from '../components/ui/ErrorComponent';

export default function Error({ error, reset }) {
  return (
    <ErrorComponent
      message={error?.message || 'Something went wrong!'}
      onRetry={reset}
    />
  );
}