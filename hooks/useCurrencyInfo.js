import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({}); // default empty object

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => res.json())
      .then((res) => setData(res[currency])) // store original lowercase keys
      .catch((err) => console.error(err));
  }, [currency]);

  return data; // keys remain lowercase
}

export default useCurrencyInfo;
