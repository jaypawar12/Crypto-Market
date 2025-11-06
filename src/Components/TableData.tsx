import type { CryptoData } from '../Types/cryptoType';

export default function TableData({ crypto }: { crypto: CryptoData }) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };
    return (
        <tr key={crypto.id} className="hover:bg-gray-700/20 transition-colors duration-200 group">
            <td className="px-6 py-4 whitespace-nowrap">
                <div className={`w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                    {crypto.market_cap_rank}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img
                            src={crypto.image}
                            alt={crypto.name}
                            className="w-10 h-10 rounded-full bg-gray-700 p-1"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/40?text=₿';
                            }}
                        />
                        {crypto.market_cap_rank <= 10 && (
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-gray-800 flex items-center justify-center">
                                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                        )}
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                                {crypto.name}
                            </span>
                            <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-md font-mono">
                                {crypto.symbol.toUpperCase()}
                            </span>
                        </div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-white font-semibold">
                    {crypto.current_price}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                <div className="text-white">
                    {crypto.market_cap}
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                <div className="text-white">{crypto.market_cap_rank}</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                <div className="text-gray-400 text-sm">
                    {formatDate(crypto.last_updated)}
                </div>
            </td>
        </tr>
    )
}
