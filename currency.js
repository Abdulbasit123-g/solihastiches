class CurrencyManager {
    constructor() {
        this.currentCurrency = localStorage.getItem('currency') || 'NGN';
        this.rates = {
            'NGN': 1,
            'USD': 0.00065, // 1 NGN = 0.00065 USD (approx 1540 NGN/USD)
            'GBP': 0.00052  // 1 NGN = 0.00052 GBP (approx 1920 NGN/GBP)
        };
        this.symbols = {
            'NGN': '₦',
            'USD': '$',
            'GBP': '£'
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        // Set initial select value
        const selector = document.getElementById('currency-select');
        if (selector) selector.value = this.currentCurrency;

        // Initial convert
        this.convertAll();
    }

    setCurrency(currency) {
        this.currentCurrency = currency;
        localStorage.setItem('currency', currency);
        this.convertAll();
    }

    convertAll() {
        const priceElements = document.querySelectorAll('[data-price-ngn]');

        priceElements.forEach(el => {
            const basePrice = parseFloat(el.getAttribute('data-price-ngn'));
            const rate = this.rates[this.currentCurrency];
            const converted = basePrice * rate;

            const symbol = this.symbols[this.currentCurrency];
            el.innerText = `${symbol}${converted.toLocaleString(undefined, {
                minimumFractionDigits: this.currentCurrency === 'NGN' ? 0 : 2,
                maximumFractionDigits: 2
            })}`;
        });
    }

    // Helper for other scripts to get current price string
    formatPrice(ngnAmount) {
        const rate = this.rates[this.currentCurrency];
        const converted = ngnAmount * rate;
        const symbol = this.symbols[this.currentCurrency];
        return `${symbol}${converted.toLocaleString(undefined, {
            minimumFractionDigits: this.currentCurrency === 'NGN' ? 0 : 2,
            maximumFractionDigits: 2
        })}`;
    }
}

const currencyManager = new CurrencyManager();
