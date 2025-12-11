const fetch = require('node-fetch');
const fetchStockPrice = (symbol) => {
    const apiUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}.NS?region=IN&lang=en-IN`;

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const latestPrice = data.chart.result[0].meta.regularMarketPrice;
            console.log('Latest Price in INR:', latestPrice);
        })
        .catch(error => {
            console.error('Error:', error.message);
        });
};

// Example usage: Fetch price for Tata Consultancy Services (TCS) from Yahoo Finance API
fetchStockPrice('TCS');
