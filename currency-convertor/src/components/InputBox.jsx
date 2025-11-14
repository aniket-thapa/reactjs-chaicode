import { useId } from 'react';

const InputBox = ({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = 'usd',
  amountDisable = false,
  currencyDisable = false,
  className = '',
}) => {
  const amountInputId = useId();
  return (
    <>
      <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
        <div className="w-1/2">
          <label
            htmlFor={amountInputId}
            className="text-black/40 mb-2 inline-block"
          >
            {label}
          </label>
          <input
            id={amountInputId}
            type="number"
            placeholder="Amount"
            className="outline-none w-full py-1.5 bg-transparent"
            disabled={amountDisable}
            value={amount}
            onChange={(e) => {
              onAmountChange && onAmountChange(Number(e.target.value));
            }}
          />
        </div>
        <div className="w-1/2 flex flex-wrap justify-end text-right">
          <p className="w-full text-black/40 mb-2">Currency type</p>
          <select
            className="rounded-lg p-1 bg-gray-100 cursor-pointer outline-none"
            value={selectCurrency}
            disabled={currencyDisable}
            onChange={(e) => {
              onCurrencyChange && onCurrencyChange(e.target.value);
            }}
          >
            {currencyOptions.map((currency) => (
              <option key={currency} className="uppercase" value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
};

export default InputBox;
