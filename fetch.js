const http = require('http');

const fetchStockPrice = (symbol) => {
    const apiUrl = `http://query1.finance.yahoo.com/v8/finance/chart/${symbol}.NS?region=IN&lang=en-IN`;

    return new Promise((resolve, reject) => {
        http.get(apiUrl, (response) => {
            let data = '';

            // A chunk of data has been received
            response.on('data', (chunk) => {
                data += chunk;
            });

            // The whole response has been received
            response.on('end', () => {
                try {
                    const jsonData = JSON.parse(data);
                    const latestPrice = jsonData.chart.result[0].meta.regularMarketPrice;
                    resolve(latestPrice);
                } catch (error) {
                    reject(error);
                }
            });
        }).on('error', (error) => {
            reject(error);
        });
    });
};

// Example usage: Fetch price for Tata Consultancy Services (TCS)
fetchStockPrice('TCS')
    .then(latestPrice => {
        console.log('Latest Price in INR:', latestPrice);
        // Here you can proceed to display the price in a webpage
    })
    .catch(error => {
        console.error('Error fetching stock price:', error);
    });
