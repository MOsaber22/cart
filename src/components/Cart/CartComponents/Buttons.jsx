
function Buttons({reset,theme,emptyCart}) {
  return (
    <>
      <div className="flex justify-around">
        <button onClick={reset} className="btn btn-active btn-neutral">Reset</button>{" "}
        <button onClick={emptyCart} className="btn btn-error">Empty</button>
        <button onClick={theme} className="btn btn-outline">Dark/Light</button>
      </div>
    </>
  );
}

export default Buttons;
