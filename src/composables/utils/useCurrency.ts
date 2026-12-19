// composables/useCurrency.ts

export interface Currency {
    code: string
    symbol: string
    name: string
    rate: number        // how many of THIS currency equals 1 NGN
    locale: string
    decimals: number
  }
  
  // Base currency: NGN (all prices in your data are NGN)
  // Update these rates when they change — or fetch from an API later
  export const CURRENCIES: Currency[] = [
    {
      code: 'NGN',
      symbol: '₦',
      name: 'Nigerian Naira',
      rate: 1,           // base
      locale: 'en-NG',
      decimals: 0
    },
    {
      code: 'GHS',
      symbol: 'GH₵',
      name: 'Ghanaian Cedi',
      rate: 0.0102,      // ~1 NGN = 0.0102 GHS (edit to your actual rate)
      locale: 'en-GH',
      decimals: 2
    },
    {
      code: 'USD',
      symbol: '$',
      name: 'US Dollar',
      rate: 0.00065,     // ~1 NGN = 0.00065 USD (edit to your actual rate)
      locale: 'en-US',
      decimals: 2
    }
  ]
  
  const STORAGE_KEY = 'emox-currency'
  
  export const useCurrency = () => {
    const currencyCode = useState<string>('currency', () => 'NGN')
  
    // Load from localStorage (client-side)
    if (import.meta.client) {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && CURRENCIES.some(c => c.code === saved)) {
        currencyCode.value = saved
      }
    }
  
    const currency = computed(
      () => CURRENCIES.find(c => c.code === currencyCode.value) || CURRENCIES[0]
    )
  
    /** Convert a base-currency (NGN) amount to the active currency, returning a number */
    const convert = (amountInNGN: number): number => {
      return amountInNGN * currency.value.rate
    }
  
    /** Format a base-currency (NGN) amount as a localized string in the active currency */
    const format = (amountInNGN: number): string => {
      const value = convert(amountInNGN)
      return new Intl.NumberFormat(currency.value.locale, {
        style: 'currency',
        currency: currency.value.code,
        maximumFractionDigits: currency.value.decimals,
        minimumFractionDigits: currency.value.decimals
      }).format(value)
    }
  
    /** Short alias — keeps all existing formatPrice(...) calls working */
    const formatPrice = (amountInNGN: number) => format(amountInNGN)
  
    /** Convert any amount FROM the active currency back TO base NGN */
    const toBase = (amountInActiveCurrency: number): number => {
      return amountInActiveCurrency / currency.value.rate
    }
  
    const setCurrency = (code: string) => {
      if (!CURRENCIES.some(c => c.code === code)) return
      currencyCode.value = code
      if (import.meta.client) localStorage.setItem(STORAGE_KEY, code)
    }
  
    return {
      currencyCode,
      currency,
      currencies: CURRENCIES,
      convert,
      format,
      formatPrice,
      toBase,
      setCurrency
    }
  }