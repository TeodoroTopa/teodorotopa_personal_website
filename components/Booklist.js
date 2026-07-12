import React from "react";
import { recentlyRead, toRead } from "@constants/books";

export default function Booklist() {
  return (
    <section className="bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold dark:text-gray-100 mb-2">
          Booklist
        </h1>
        <p className="text-gray-500 dark:text-gray-300 mb-6">
          A running log of what I've recently read, plus what's queued up
          next. Mostly data science, ecology, and the occasional novel.
        </p>

        <div className="bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-md p-4 mb-10">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            <strong>Work in progress:</strong> this list is sample data while
            I settle on a design. Check back for the real thing.
          </p>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Recently Read
        </h2>
        <div className="space-y-4 mb-12">
          {recentlyRead.map((book, idx) => (
            <RecentlyReadRow key={idx} {...book} />
          ))}
        </div>

        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          To-Read Pile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {toRead.map((book, idx) => (
            <ToReadCard key={idx} {...book} />
          ))}
        </div>
      </div>
    </section>
  );
}

const RecentlyReadRow = ({ title, author, genre, finished, rating, blurb }) => {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-md p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
      <div className="flex items-center justify-between flex-wrap gap-y-1">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {finished} &middot; {genre}
        </span>
        <span className="text-yellow-500 text-sm" aria-label={`${rating} out of 5 stars`}>
          {"★".repeat(rating)}
          <span className="text-gray-300 dark:text-gray-600">
            {"★".repeat(5 - rating)}
          </span>
        </span>
      </div>
      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mt-1">
        {title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm">{author}</p>
      <p className="text-gray-600 dark:text-gray-400 mt-2">{blurb}</p>
    </div>
  );
};

const ToReadCard = ({ title, author, genre }) => {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-md p-3">
      <span className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">
        {genre}
      </span>
      <h3 className="font-semibold text-gray-800 dark:text-gray-200 mt-1">
        {title}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{author}</p>
    </div>
  );
};
