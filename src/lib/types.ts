
export type Currency = 'USD' | 'EUR' | 'GBP';

export interface EntropyResults {
  entropyPerChar: number;
  totalEntropy: number;
  combinations: string;
  estimatedCrackTime: string;
}

export interface CryptoInvestmentFormData {
  cryptoAmount: number;
  cryptoTicker: 'BTC' | 'ETH' | 'SOL' | 'ADA' | 'DOGE' | 'DOT' | 'LINK' | 'LTC' | 'BCH' | 'XLM' | 'FIL' | 'TRX' | 'XMR' | 'EOS';
  investmentPeriod: number; // in years
}

export interface CryptoInvestmentResults {
  futureValue: number;
  currentPriceUSD?: number;
  initialInvestmentUSD?: number;
  cryptoTicker: string;
}

// General type for displaying results in a list
export interface ResultItem {
  label: string;
  value: string | number;
  isEmphasized?: boolean;
  currencyCode?: Currency;
}

export interface Article {
  title: string;
  description: string;
  slug: string;
  category: string;
  content?: string;
}
