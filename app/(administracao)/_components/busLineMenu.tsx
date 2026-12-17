import { Options } from "./busLineManager";

export default function BusLineMenu({
  selectedOption,
  onSelect,
  hasLineId,
}: {
  selectedOption: Options;
  onSelect: (option: Options) => void;
  hasLineId: boolean
}) {
  const activeStyle = "bg-icy-aqua-700 font-title text-semibold text-white tracking-widest rounded-t-md font-bold italic px-2";
  const basicStyle = "font-bold border-b-2 border-transparent py-1 px-2 hover:border-black " +
  "disabled:border-0 disabled:opacity-50 disabled:cursor-not-allowed";
  return (
    <div className="w-85 bg-slate-50 flex flex-col justify-around items-center h-full">
      {Object.values(Options).map((option) => (
        <button
          type="button"
          key={option}
          className={(selectedOption === option) ? activeStyle : basicStyle}
          onClick={() => onSelect(option)}
          disabled={(option === Options.basic) ? false : !hasLineId}
        >
          {option}
        </button>
      ))}
    </div>
  );
}