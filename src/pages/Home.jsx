import { useEffect, useState } from "react";
import { fetchCryptos } from "../api/coinGecko";
import { CryptoCard } from "../components/CryptoCard";

export const Home = () => {
    const [cryptoList, setCryptoList] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [viewMode, setViewMode] = useState("list");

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

            <div className="controls">
                <div className="filter-group"></div>
                <div className="view-toggle">
                    <button
                        className={viewMode == "grid" ? "active" : ""}
                        onClick={() => setViewMode("grid")}
                    >Grid</button>
                    <button
                        className={viewMode == "list" ? "active" : ""}
                        onClick={() => setViewMode("list")}
                    >List</button>
                </div>
            </div>

            {isLoading ? (
                <div className="loading">
                    <div className="spinner" />
                    <p>Loading crypto data...</p>
                </div>
            ) : (
                <div className={`crypto-container ${viewMode}`}>
                    {/* mapping */}
                    {cryptoList.map((crypto, index) => (
                        <CryptoCard key={index} crypto={crypto} />    
                    ))}
                </div>
            )}
        </div>
    );
}