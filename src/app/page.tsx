"use client";
import React from "react";

const RandomPage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-green-800 text-center px-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4">Random Simple Page</h1>

      {/* Paragraph */}
      <p className="text-lg text-gray-700 mb-8 max-w-xl">
        This is another very simple page layout.  
        It contains a heading, a short paragraph, and an image inside a box.
      </p>

      {/* Image inside box */}
      <div className="w-80 h-60 border border-gray-400 rounded-md flex items-center justify-center">
        <img
          src="apple.jpg"
          alt="Random"
          className="object-cover w-full h-full rounded-md"
        />
      </div>
    </main>
  );
};

export default RandomPage;
