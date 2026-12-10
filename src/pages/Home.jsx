import { useEffect } from "react";
import { fetchCryptos } from "../api/coinGecko";

export const Home = () => {

    const fetchCryptoData = async () => {

        try {
            const data = await fetchCryptos();
            console.log(data);
        } catch (err) {
            console.log(err.message);
        }
    }

    useEffect(() => {
        fetchCryptoData();
    }, []);

    return (
        <div>This is home page</div>
    );
}