export const formatPrice = price => {
    if (price < 0.01) {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "INR",
            minimumFractionDigits: 8,
            maximumFractionDigits: 8
        }).format(price.toFixed(8));
    }

    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(price);
};

export const formatMarketCap = (marketCap) => {
  if (marketCap >= 1e12) return `${(marketCap / 1e12).toFixed(2)}T`;
  if (marketCap >= 1e9) return `${(marketCap / 1e9).toFixed(2)}B`;
  if (marketCap >= 1e6) return `${(marketCap / 1e6).toFixed(2)}M`;
  return marketCap.toLocaleString();
};

export const formatINRMarketCap = (marketCap) => {
  if (marketCap === null || marketCap === undefined) return "N/A";

  // 1 Crore = 10,000,000 (1e7)
  if (marketCap >= 1e7) {
    return `${(marketCap / 1e7).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    })} Cr`;
  }

  // 1 Lakh = 100,000 (1e5)
  if (marketCap >= 1e5) {
    return `${(marketCap / 1e5).toFixed(2)} L`;
  }

  return `${marketCap.toLocaleString("en-IN")}`;
//   return `₹${marketCap.toLocaleString("en-IN")}`;
};
