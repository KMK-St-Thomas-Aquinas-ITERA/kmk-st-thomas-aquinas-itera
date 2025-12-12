import React from 'react';

const QuoteSection = ({ quote, author }) => {
  return (
    <div className="quote-section bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-6 md:p-12 my-10 md:my-16 text-center">
      <div className="quote-icon text-primary mb-4 md:mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-12 md:h-16 md:w-16 mx-auto opacity-20"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
      </div>
      <blockquote className="text-xl md:text-2xl lg:text-3xl font-light italic text-gray-700 mb-4 md:mb-6 max-w-3xl mx-auto">
        "{quote}"
      </blockquote>
      <cite className="text-primary font-medium text-base md:text-lg">
        - {author}
      </cite>
    </div>
  );
};

export default QuoteSection;