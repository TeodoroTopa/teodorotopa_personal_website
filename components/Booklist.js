import React from "react";
import { recentlyRead, toRead } from "@constants/books";

const spineColors = [
  "bg-emerald-600",
  "bg-amber-600",
  "bg-sky-600",
  "bg-rose-600",
  "bg-indigo-600",
  "bg-teal-600",
];

export default function Booklist() {
  return (
    <section className="bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto h-28 lg:h-48 bg-white dark:bg-gray-800">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold md:pb-5 lg:py-10 text-center md:text-left">
          Booklist
        </h1>
      </div>

      <div className="bg-[#F1F1F1] dark:bg-gray-900 pb-40">
        <p className="max-w-6xl mx-auto font-medium pt-10">
          Books I've recently read, and what's next on the pile. Mostly data
          science, ecology, and the occasional novel.
        </p>

        <h2 className="max-w-6xl mx-auto text-2xl font-semibold mt-12 mb-6">
          Recently Read
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {recentlyRead.map((book, idx) => (
            <BookCard
              key={idx}
              {...book}
              color={spineColors[idx % spineColors.length]}
            />
          ))}
        </div>

        <h2 className="max-w-6xl mx-auto text-2xl font-semibold mt-16 mb-6">
          To-Read Pile
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {toRead.map((book, idx) => (
            <ToReadCard key={idx} {...book} />
          ))}
        </div>
      </div>
    </section>
  );
}

const BookCard = ({ title, author, genre, finished, rating, blurb, color }) => {
  return (
    <div className="w-full block shadow-2xl">
      <div className="relative overflow-hidden">
        <div
          className={`h-56 flex flex-col justify-between p-4 ${color}`}
        >
          <span className="self-start text-xs font-semibold uppercase tracking-wide text-white/80 bg-black/20 rounded-md px-2 py-1">
            {genre}
          </span>
          <div>
            <h3 className="text-white font-bold text-xl leading-tight">
              {title}
            </h3>
            <p className="text-white/80 text-sm mt-1">{author}</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-yellow-500 text-sm" aria-label={`${rating} out of 5 stars`}>
              {"★".repeat(rating)}
              <span className="text-gray-300 dark:text-gray-600">
                {"★".repeat(5 - rating)}
              </span>
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {finished}
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm">{blurb}</p>
        </div>
      </div>
    </div>
  );
};

const ToReadCard = ({ title, author, genre }) => {
  return (
    <div className="border border-dashed border-gray-300 dark:border-gray-600 rounded-md p-3 bg-white/50 dark:bg-gray-800/50">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
        {genre}
      </span>
      <h3 className="font-semibold text-sm mt-1 text-gray-800 dark:text-gray-200">
        {title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">{author}</p>
    </div>
  );
};
