document.getElementById('stock-filter-form').addEventListener('submit', function (event) {
    event.preventDefault();

    // Get selected values from form inputs
    const sector = document.getElementById('sector').value;
    const market = document.getElementById('market').value;
    const index = document.getElementById('index').value;
    const riskLevel = document.getElementById('risk-level').value;

    // Fetch data from CSV file (assuming you have a function to do this)
    fetchDataFromCSV().then(function (data) {
        // Filter stocks based on user inputs
        const filteredStocks = data.filter(function (stock) {
            return stock.Sector === sector &&
                stock.Market === market &&
                stock.Index === index &&
                stock['Risk Level'] === riskLevel;
        });

        // Display filtered stocks in table format
        displayStocks(filteredStocks);
    });
});

function fetchDataFromCSV() {
    // Implement this function to fetch data from the CSV file
    // For simplicity, let's assume it returns a Promise with the CSV data
    return new Promise(function (resolve, reject) {
        // Fetch data from CSV file (e.g., using fetch() or XMLHttpRequest)
        // Parse the CSV data and resolve the Promise with the parsed data
        const csvData = [
            { "Stock Name": "Chambal Fertlizers", "Sector": "Agricultural", "Market": "Mid", "Index": "BSE", "Risk Level": "Low", "Price": "₹702" },

            { "Stock Name": "UPL", "Sector": "Agricultural", "Market": "Mid", "Index": "BSE", "Risk Level": "Low", "Price": "₹192" },
            { "Stock Name": "Cipla", "Sector": "Healthcare", "Market": "Mid", "Index": "NSE", "Risk Level": "Medium", "Price": "₹156" },
            { "Stock Name": "SBI Life Insurance", "Sector": "Financials", "Market": "High", "Index": "BSE", "Risk Level": "High", "Price": "₹156" },
            { "Stock Name": "PL Industries", "Sector": "Agricultural", "Market": "Average", "Index": "NSE", "Risk Level": "Low", "Price": "₹224" },
            { "Stock Name": "Zydus", "Sector": "Healthcare", "Market": "High", "Index": "BSE", "Risk Level": "High", "Price": "₹1050" },
            { "Stock Name": "Adani Enterprises", "Sector": "Financials", "Market": "Mid", "Index": "NSE", "Risk Level": "Medium", "Price": "₹850" },
            { "Stock Name": "National Fertlizers", "Sector": "Agricultural", "Market": "High", "Index": "BSE", "Risk Level": "Medium", "Price": "₹440" },
            { "Stock Name": "Lupin", "Sector": "Healthcare", "Market": "Mid", "Index": "NSE", "Risk Level": "Low", "Price": "₹780" },
            { "Stock Name": "LIC", "Sector": "Financials", "Market": "Average", "Index": "BSE", "Risk Level": "Low", "Price": "₹620" },
            { "Stock Name": "ICCI Bank", "Sector": "Banking", "Market": "High", "Index": "NSE", "Risk Level": "Medium", "Price": "₹930" },
            { "Stock Name": "HDFC Bank", "Sector": "Banking", "Market": "Mid", "Index": "BSE", "Risk Level": "High", "Price": "₹1280" },
            { "Stock Name": "Siemens", "Sector": "Industry", "Market": "Average", "Index": "NSE", "Risk Level": "Low", "Price": "₹360" },
            { "Stock Name": "BHEL", "Sector": "Industry", "Market": "High", "Index": "BSE", "Risk Level": "Medium", "Price": "₹540" },
            { "Stock Name": "Zee Entertainment", "Sector": "Media & Entertainment", "Market": "Mid", "Index": "NSE", "Risk Level": "Low", "Price": "₹720" },
            { "Stock Name": "Media Matrix", "Sector": "Media & Entertainment", "Market": "Mid", "Index": "BSE", "Risk Level": "High", "Price": "₹980" },
            { "Stock Name": "Page Industres", "Sector": "Textiles", "Market": "Average", "Index": "NSE", "Risk Level": "Medium", "Price": "₹410" },
            { "Stock Name": "Vedant Fashions", "Sector": "Textiles", "Market": "High", "Index": "BSE", "Risk Level": "Low", "Price": "₹670" },



            { "Stock Name": "Sun Pharmaceutical Industries", "Sector": "Healthcare", "Market": "Mid", "Index": "NSE", "Risk Level": "Medium", "Price": "₹86" },
            { "Stock Name": "ICCI Insurance", "Sector": "Financials", "Market": "High", "Index": "BSE", "Risk Level": "High", "Price": "₹56" },
            // Add more stock data here...
        ];
        resolve(csvData);
    });
}
function displayStocks(stocks) {
    const tableContainer = document.getElementById('stock-table-container');

    // Clear previous table
    tableContainer.innerHTML = '';

    // Create table element
    const table = document.createElement('table');
    table.className = 'table-auto w-full border-collapse border border-gray-400';

    // Create table header row
    const headerRow = table.insertRow();
    for (const key in stocks[0]) {
        if (key !== 'Price') {
            const headerCell = document.createElement('th');
            headerCell.className = 'px-4 py-2 bg-gray-200 border border-gray-400';
            headerCell.textContent = key;
            headerRow.appendChild(headerCell);
        }
    }
    // Add "Price" column to the header row
    const priceHeaderCell = document.createElement('th');
    priceHeaderCell.className = 'px-4 py-2 bg-gray-200 border border-gray-400';
    priceHeaderCell.textContent = 'Price';
    headerRow.appendChild(priceHeaderCell);

    // Create table rows for each stock
    stocks.forEach(function (stock) {
        const row = table.insertRow();
        for (const key in stock) {
            if (key !== 'Price') {
                const cell = row.insertCell();
                cell.className = 'px-4 py-2 border border-gray-400';
                cell.textContent = stock[key];
            }
        }
        // Add cell for the price column
        const priceCell = row.insertCell();
        priceCell.className = 'px-4 py-2 border border-gray-400';
        priceCell.textContent = stock['Price'];
    });

    // Append table to container
    tableContainer.appendChild(table);
}
