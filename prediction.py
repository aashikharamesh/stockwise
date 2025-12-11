from flask import Flask, jsonify
import yfinance as yf

app = Flask(__name__)

@app.route('/stock/<ticker>')
def get_stock_price(ticker):
    try:
        stock_data = yf.Ticker(ticker)
        current_price = stock_data.history(period='1d')['Close'].iloc[-1]
        return jsonify({'ticker': ticker, 'price': current_price})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
