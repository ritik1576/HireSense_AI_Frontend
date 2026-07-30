import React, { useState, useMemo } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import SearchBar from './SearchBar';

export default function DataTable({ 
  columns = [], // Array of { key, label, sortable, render }
  data = [], 
  searchPlaceholder = 'Search data...',
  searchKeys = [], // Keys to search against
  pageSize = 5,
  initialSort = { key: '', direction: 'asc' }
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState(initialSort);

  // Handle search
  const filteredData = useMemo(() => {
    if (!searchQuery.trim() || searchKeys.length === 0) return data;
    
    return data.filter((row) => 
      searchKeys.some((key) => {
        const val = row[key];
        return val ? String(val).toLowerCase().includes(searchQuery.toLowerCase()) : false;
      })
    );
  }, [data, searchQuery, searchKeys]);

  // Handle sorting
  const sortedData = useMemo(() => {
    const sortableItems = [...filteredData];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [filteredData, sortConfig]);

  // Handle pagination
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return sortedData.slice(startIndex, startIndex + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="card-soft rounded-3xl overflow-hidden bg-surface/30 border border-border/50">
      
      {/* Search Header */}
      {searchKeys.length > 0 && (
        <div className="p-4 border-b border-border/50 bg-surface/40 flex items-center justify-between">
          <SearchBar 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1); // Reset page on search
            }}
            placeholder={searchPlaceholder}
            onClear={() => setSearchQuery('')}
          />
        </div>
      )}

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-surface-strong/40 text-foreground/60 text-xs uppercase tracking-wider border-b border-border/50">
            <tr>
              {columns.map((col) => (
                <th 
                  key={col.key} 
                  className={`px-6 py-4 font-medium ${col.sortable ? 'cursor-pointer select-none hover:text-foreground' : ''}`}
                  onClick={() => col.sortable && requestSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    {col.sortable && <ArrowUpDown size={14} className="opacity-70" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-surface-strong/20 transition-colors group">
                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-4 text-foreground/80 font-medium">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-6 py-16 text-center text-foreground/50">
                  No matching data found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-6 py-4 border-t border-border/50 flex items-center justify-between bg-surface-strong/10">
        <p className="text-xs text-foreground/50 hidden sm:block">
          Showing <span className="font-semibold text-foreground/75">{(currentPage - 1) * pageSize + 1}</span> to{' '}
          <span className="font-semibold text-foreground/75">
            {Math.min(currentPage * pageSize, sortedData.length)}
          </span>{' '}
          of <span className="font-semibold text-foreground/75">{sortedData.length}</span> results
        </p>
        <div className="flex items-center gap-1">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`w-8 h-8 rounded-lg font-medium text-sm flex items-center justify-center transition-colors ${
                currentPage === idx + 1 
                  ? 'bg-primary text-primary-foreground shadow-sm' 
                  : 'hover:bg-surface-strong text-foreground/70'
              }`}
            >
              {idx + 1}
            </button>
          ))}
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="p-2 border border-border/50 rounded-lg hover:bg-surface-strong transition-colors text-foreground/60 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

    </div>
  );
}
