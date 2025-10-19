// src/components/CompanyDirectory.js
import React from 'react';
import { useCompany } from '../context/CompanyContext';
import FilterBar from './FilterBar';
import CompanyCard from './CompanyCard';
import LoadingSpinner from './LoadingSpinner';
import Pagination from './Pagination';
import { AlertCircle, Building2, SortAsc, SortDesc } from 'lucide-react';

export default function CompanyDirectory() {
  const {
    filteredCompanies,
    loading,
    error,
    sortBy,
    sortOrder,
    setSort,
    currentPage,
    itemsPerPage,
    setPage // Add this line to import setPage from context
  } = useCompany();

  // Pagination calculations
  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentCompanies = filteredCompanies.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field) => {
    const newOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSort(field, newOrder);
  };

  const SortButton = ({ field, children }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
    >
      {children}
      {sortBy === field && (
        sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />
      )}
    </button>
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Companies</h3>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <FilterBar />

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="flex items-center gap-3 mb-4 sm:mb-0">
          <Building2 className="w-6 h-6 text-gray-600" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Companies
            </h2>
            <p className="text-gray-600 text-sm">
              Showing {currentCompanies.length} of {filteredCompanies.length} companies
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <SortButton field="name">
            Name
          </SortButton>
          <SortButton field="size">
            Size
          </SortButton>
        </div>
      </div>

      {/* Companies Grid */}
      {currentCompanies.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {currentCompanies.map(company => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setPage} // This should work now
            />
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No companies found</h3>
          <p className="text-gray-600">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  );
}