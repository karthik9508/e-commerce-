import React from 'react';

const ErrorComponent = ({ message = 'An error occurred', onRetry = null }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="bg-yellow-100 text-yellow-700 p-4 rounded-full mb-4 border-2 border-yellow-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-black mb-2">Error</h2>
      <p className="text-gray-600 mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-yellow-400 text-black px-6 py-3 rounded-lg hover:bg-yellow-300 transition duration-300 font-semibold"
        >
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorComponent;