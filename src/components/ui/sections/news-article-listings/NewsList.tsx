"use client";
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from "lucide-react";

const NewsList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage, setResultsPerPage] = useState(9);
  const totalPages = 25; // Example total number of pages

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const handleResultsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setResultsPerPage(Number(e.target.value));
    setCurrentPage(1); // Reset to page 1 when changing results per page
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const renderPageNumbers = () => {
    const maxDisplayedPages = 4;
    let pageNumbers = [];

    // Show first few pages (1-4)
    for (let i = 1; i <= Math.min(maxDisplayedPages, totalPages); i++) {
      pageNumbers.push(i);
    }

    // If current page is after 4 and before totalPages, show '...'
    if (currentPage > maxDisplayedPages) {
      pageNumbers = [1, '...', currentPage, currentPage + 1, '...', totalPages];
    }

    return pageNumbers.map((page, index) => {
      if (page === '...') {
        return (
          <span key={index} className="p-2 text-gray-500">...</span>
        );
      }
      return (
        typeof page === "number" ? (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`py-2 px-3 rounded ${currentPage === page ? 'bg-purple-1 text-white' : 'bg-white text-black-2'}`}
          >
            {page}
          </button>
        ) : null
      );
    });
  };

  return (
    <div className="py-4 flex flex-wrap items-center gap-4 justify-center">
      {/* Pagination */}
      <div className="flex flex-wrap justify-center items-center space-x-2 md:space-x-4">
        {/* Chevron Left Button using Lucide icon */}
        <button
          onClick={handlePrevPage}
          disabled={currentPage === 1}
          className="p-2 border border-gray-2 rounded bg-white text-black-2 disabled:opacity-50 flex items-center space-x-1"
        >
          <ChevronLeft size={16} />
          <span>Back</span>
        </button>

        {/* Page numbers */}
        {renderPageNumbers()}

        {/* Chevron Right Button using Lucide icon */}
        <button
          onClick={handleNextPage}
          disabled={currentPage === totalPages}
          className="p-2 rounded bg-white text-black-2  border border-gray-2 disabled:opacity-50 flex items-center space-x-1"
        >
          <span>Next</span>
          <ChevronRight size={16} />
        </button>
      </div>
      
      {/* Results per page dropdown */}
      <div className="mt-4 md:mt-0 flex flex-col md:flex-row items-center space-x-2 md:space-x-4">
        <label className="mr-2 text-sm text-black-2 md:text-base">Results per page:</label>
        <select
          value={resultsPerPage}
          onChange={handleResultsPerPageChange}
          className="border border-gray-2 bg-white text-black-2 p-2 rounded"
        >
          <option value={9}>9</option>
          <option value={18}>18</option>
          <option value={27}>27</option>
        </select>
      </div>
    </div>
  );
};

export default NewsList;
