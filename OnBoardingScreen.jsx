import React from 'react';

const OnBoardingScreen = ({
  image,
  title,
  text,
  onNext,
  showSkip,
  onSkip,
  current,
  total
}) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4 py-6">
      {/* White Card */}
      <div className="relative bg-white rounded-3xl shadow-xl w-full h-full
        max-w-[1440px] max-h-[800px]
        lg:max-w-[1600px] lg:max-h-[900px]
        flex flex-col md:flex-row p-4 sm:p-6 md:p-8"
      >
        {/* Skip Button: positioned at top-right corner of white card, outside gray container */}
        {showSkip && (
          <button
            onClick={onSkip}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-sm sm:text-base text-gray-500 font-bold hover:text-gray-700 transition-colors duration-200 z-20"
          >
            Skip
          </button>
        )}

        {/* Left Side: Image */}
        <div className="flex justify-center items-center w-full md:w-1/2">
          <img
            src={image}
            alt="Onboarding visual"
            className="w-[452px] h-[300px]
              sm:w-[600px] sm:h-[400px]
              md:w-full md:h-[535px]
              object-contain
              rounded-[35px]
              transition-all duration-300"
          />
        </div>

        {/* Right Side: Gray Box */}
        <div className="relative w-full md:w-1/2 mt-10 md:mt-0">
          <div className="bg-gray-200 rounded-xl px-6 py-8 w-full h-full flex flex-col justify-center">
            {/* Title & Text */}
            <div className="text-left font-lexend mb-12">
              <h2 className="text-2xl font-bold text-cyan-600 mb-2">{title}</h2>
              <p className="text-base text-gray-800 leading-relaxed">{text}</p>
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              {/* Dots */}
              <div className="flex gap-2">
                {Array.from({ length: total }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full transition duration-300 ${
                      i === current ? 'bg-cyan-600' : 'bg-gray-400'
                    }`}
                  ></span>
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={onNext}
                aria-label="Next screen"
                className="bg-cyan-600 text-white w-10 h-10 sm:w-12 sm:h-12 text-lg sm:text-xl rounded-full flex items-center justify-center hover:bg-teal-700 transition"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnBoardingScreen;