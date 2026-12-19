import { useState } from 'react';

export default function DataTable({
    columns,
    data,
    pagination,
    searchValue = '',
    onSearch,
    onPageChange,
    emptyMessage = 'No records found.',
}) {
    const [localSearch, setLocalSearch] = useState(searchValue);

    const handleSearch = (e) => {
        e.preventDefault();
        if (onSearch) onSearch(localSearch);
    };

    return (
        <div className="bg-gray-800/50 rounded-xl border border-gray-700/50 overflow-hidden backdrop-blur-sm">
            {/* Search bar */}
            {onSearch && (
                <div className="p-4 border-b border-gray-700/50">
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <div className="relative flex-1">
                            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                value={localSearch}
                                onChange={(e) => setLocalSearch(e.target.value)}
                                placeholder="Search by challan, lot, design, supplier..."
                                className="w-full pl-10 pr-4 py-2 bg-gray-900/50 border border-gray-700/50 rounded-lg text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40 transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors"
                        >
                            Search
                        </button>
                    </form>
                </div>
            )}

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-700/50">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider"
                                    style={col.width ? { width: col.width } : {}}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                        {data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-4 py-12 text-center text-gray-500 text-sm">
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((row, idx) => (
                                <tr
                                    key={row.id || idx}
                                    className="hover:bg-white/[0.02] transition-colors"
                                >
                                    {columns.map((col) => (
                                        <td key={col.key} className="px-4 py-3 text-sm text-gray-300">
                                            {col.render ? col.render(row) : row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.last_page > 1 && (
                <div className="px-4 py-3 border-t border-gray-700/50 flex items-center justify-between">
                    <p className="text-xs text-gray-500">
                        Showing {pagination.from}–{pagination.to} of {pagination.total}
                    </p>
                    <div className="flex gap-1">
                        {pagination.links.map((link, i) => {
                            if (!link.url) return null;
                            return (
                                <button
                                    key={i}
                                    onClick={() => onPageChange && onPageChange(link.url)}
                                    className={`px-3 py-1 text-xs rounded-md transition-colors ${
                                        link.active
                                            ? 'bg-indigo-600 text-white'
                                            : 'text-gray-400 hover:bg-white/5'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
