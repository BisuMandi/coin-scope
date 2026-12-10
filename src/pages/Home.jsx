import { useEffect, useState } from "react";
import { fetchCryptos } from "../api/coinGecko";
import { CryptoCard } from "../components/CryptoCard";

export const Home = () => {
    const [cryptoList, setCryptoList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchCryptoData = async () => {

        try {
            const data = await fetchCryptos();
            setCryptoList(data);
        } catch (err) {
            console.log("Error fetching crypto data", err.message);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchCryptoData();
    }, []);

    return (
        <div className="app">
            {isLoading ? (
                <div className="loading">
                    <div className="spinner" />
                    <p>Loading crypto data...</p>
                </div>
            ) : (
                <div className="crypto-container">
                    {/* mapping */}
                    {cryptoList.map((crypto, index) => (
                        <CryptoCard key={index} crypto={crypto} />    
                    ))}
                </div>
            )}
        </div>
    );
}