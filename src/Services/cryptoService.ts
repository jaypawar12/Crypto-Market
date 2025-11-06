import axios from "axios";

class CryptoService {
    baseUrl = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd";

    async getCryptoData() {
        try {
            const res = await axios.get(this.baseUrl);

            return res.data;
        }
        catch (error) {
            console.error("Error fetching crypto data:", error);
            throw error;
        }
    }
}

export const cryptoService = new CryptoService();