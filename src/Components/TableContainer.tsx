import { useState, useEffect } from "react";
import { cryptoService } from "../Services/cryptoService";
import type { CryptoData } from "../Types/cryptoType";
import TableData from "./TableData";

export default function TableContainer() {


    const [cryptoData, setCryptoData] = useState<CryptoData[]>([]);
    const [filteredData, setFilteredData] = useState<CryptoData[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        name: "",
        symbol: "",
        marketCapRank: ""
    });

    const recordsPerPage = 10;

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [cryptoData, filters]);

    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const data = await cryptoService.getCryptoData();
            setCryptoData(data);
        } catch (error) {
            console.error("Error fetching crypto data:", error);
        } finally {
            setLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...cryptoData];

        // Filter by name
        if (filters.name) {
            filtered = filtered.filter(crypto =>
                crypto.name.toLowerCase().includes(filters.name.toLowerCase())
            );
        }

        // Filter by symbol
        if (filters.symbol) {
            filtered = filtered.filter(crypto =>
                crypto.symbol.toLowerCase().includes(filters.symbol.toLowerCase())
            );
        }

        // Filter by market cap rank
        if (filters.marketCapRank) {
            switch (filters.marketCapRank) {
                case "1-50":
                    filtered = filtered.filter(crypto => crypto.market_cap_rank >= 1 && crypto.market_cap_rank <= 50);
                    break;
                case "51-100":
                    filtered = filtered.filter(crypto => crypto.market_cap_rank >= 51 && crypto.market_cap_rank <= 100);
                    break;
                case "101-200":
                    filtered = filtered.filter(crypto => crypto.market_cap_rank >= 101 && crypto.market_cap_rank <= 200);
                    break;
                case "201+":
                    filtered = filtered.filter(crypto => crypto.market_cap_rank >= 201);
                    break;
                default:
                    break;
            }
        }

        setFilteredData(filtered);
    };

    // Pagination logic
    const indexOfLastRecord = currentPage * recordsPerPage;
    const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
    const currentRecords = filteredData.slice(indexOfFirstRecord, indexOfLastRecord);
    const totalPages = Math.ceil(filteredData.length / recordsPerPage);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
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

    const handleFilterChange = (filterType: any, value: string) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
    };









    // Generate page numbers for pagination
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            // Show all pages if total pages are less than max visible
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            // Show limited pages with ellipsis
            if (currentPage <= 3) {
                // Near the start
                for (let i = 1; i <= 4; i++) {
                    pageNumbers.push(i);
                }
                pageNumbers.push('...');
                pageNumbers.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                // Near the end
                pageNumbers.push(1);
                pageNumbers.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) {
                    pageNumbers.push(i);
                }
            } else {
                // In the middle
                pageNumbers.push(1);
                pageNumbers.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) {
                    pageNumbers.push(i);
                }
                pageNumbers.push('...');
                pageNumbers.push(totalPages);
            }
        }

        return pageNumbers;
    };
    return (
        <div className="max-w-7xl mx-auto">
            <div className="bg-gray-800/30 backdrop-blur-sm rounded-3xl border border-gray-700/50 shadow-2xl overflow-hidden">
                {/* Table Header with Filters */}
                <div className="px-6 py-4 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-900/50">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <h2 className="text-xl font-semibold text-white">Cryptocurrencies</h2>

                        <div className="flex flex-col sm:flex-row gap-4">
                            {/* Name Search Filter */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search name..."
                                    value={filters.name}
                                    onChange={(e) => handleFilterChange('name', e.target.value)}
                                    className="bg-gray-700/50 border border-gray-600 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64"
                                />
                                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>

                            {/* Symbol Search Filter */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search symbol..."
                                    value={filters.symbol}
                                    onChange={(e) => handleFilterChange('symbol', e.target.value)}
                                    className="bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-40 font-mono"
                                />
                            </div>

                            {/* Market Cap Rank Filter */}
                            <div className="flex gap-4">
                                <div className="relative">
                                    <select
                                        value={filters.marketCapRank}
                                        onChange={(e) => handleFilterChange('marketCapRank', e.target.value)}
                                        className="bg-gray-700/50 border border-gray-600 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-48 appearance-none cursor-pointer"
                                    >
                                        <option value="">Market Cap Rank</option>
                                        <option value="1-50">Top 1-50</option>
                                        <option value="51-100">Top 51-100</option>
                                        <option value="101-200">Top 101-200</option>
                                        <option value="201+">Rank 201+</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Refresh Button */}
                                <button
                                    onClick={fetchData}
                                    disabled={loading}
                                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white px-4 py-2 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 flex items-center gap-2"
                                >
                                    <svg
                                        className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                    {loading ? "Loading..." : "Refresh"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-700/50">
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    No.
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Name
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    Price
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">
                                    Market Cap
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">
                                    Market Cap Rank
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">
                                    Last Updated
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/30">
                            {loading ? (
                                // Loading Skeleton
                                Array.from({ length: 10 }).map((_, index) => (
                                    <tr key={index} className="hover:bg-gray-700/20 transition-colors duration-200">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="w-8 h-8 bg-gray-700 rounded-lg animate-pulse"></div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-gray-700 rounded-full animate-pulse"></div>
                                                <div className="space-y-2">
                                                    <div className="w-24 h-4 bg-gray-700 rounded animate-pulse"></div>
                                                    <div className="w-12 h-3 bg-gray-700 rounded animate-pulse"></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="w-20 h-4 bg-gray-700 rounded animate-pulse"></div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                                            <div className="w-16 h-4 bg-gray-700 rounded animate-pulse"></div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                                            <div className="w-8 h-4 bg-gray-700 rounded animate-pulse"></div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                                            <div className="w-24 h-4 bg-gray-700 rounded animate-pulse"></div>
                                        </td>
                                    </tr>
                                ))
                            ) : currentRecords.length === 0 ? (
                                // No results state
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center">
                                        <div className="text-gray-400 text-lg">No cryptocurrencies found</div>
                                        <div className="text-gray-500 text-sm mt-2">
                                            Try adjusting your filters or search terms
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                // Data rows
                                currentRecords.map((crypto) => (
                                    <TableData crypto={crypto} />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Table Footer */}
                <div className="px-6 py-4 border-t border-gray-700/50 bg-gradient-to-r from-gray-800/50 to-gray-900/50">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-gray-400 text-sm mb-4 sm:mb-0">
                            Showing <span className="text-white font-semibold">
                                {filteredData.length === 0 ? 0 : indexOfFirstRecord + 1}
                            </span> to{" "}
                            <span className="text-white font-semibold">
                                {Math.min(indexOfLastRecord, filteredData.length)}
                            </span> of{" "}
                            <span className="text-white font-semibold">{filteredData.length}</span> coins
                            {totalPages > 1 && (
                                <span className="text-gray-500 ml-2">
                                    (Page {currentPage} of {totalPages})
                                </span>
                            )}
                        </p>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handlePrevPage}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 text-gray-400 hover:text-white disabled:text-gray-600 disabled:cursor-not-allowed transition-colors rounded-lg hover:bg-gray-700/50 disabled:hover:bg-transparent flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                    Previous
                                </button>

                                <div className="flex items-center gap-1">
                                    {getPageNumbers().map((pageNumber, index) => (
                                        pageNumber === '...' ? (
                                            <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-500">
                                                ...
                                            </span>
                                        ) : (
                                            <button
                                                key={pageNumber}
                                                onClick={() => handlePageChange(pageNumber as number)}
                                                className={`px-4 py-2 rounded-lg transition-all duration-200 ${currentPage === pageNumber
                                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                                                    : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                                                    }`}
                                            >
                                                {pageNumber}
                                            </button>
                                        )
                                    ))}
                                </div>

                                <button
                                    onClick={handleNextPage}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 text-gray-400 hover:text-white disabled:text-gray-600 disabled:cursor-not-allowed transition-colors rounded-lg hover:bg-gray-700/50 disabled:hover:bg-transparent flex items-center gap-2"
                                >
                                    Next
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
