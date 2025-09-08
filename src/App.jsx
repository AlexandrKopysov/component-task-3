import { useState } from "react"
import "./app.css"
import "./calc.css"

export const App = () => {

	const symbols = [7, 8, 9, "C", 4, 5, 6, "+", 1, 2, 3, "-", 0, "="]
	const [resultRow, setResultRow] = useState("0")

	function addSymbol(symbol) {
		setResultRow(resultRow === "0" ? symbol : resultRow + symbol)
	}

	function clear() {
		setResultRow("0")
	}

	function calculate() {
		const result = eval(resultRow)
		setResultRow(result)
	}

	return <div className="app">
		<div className="calculator">
			<div className="display">{resultRow}</div>
			<div className="buttons">
				{
					symbols.map((s, i) => {
						if (
							s === "+"
							|| s === "-"
						) return <button key={i} className="operation" onClick={() => addSymbol(s)}>{s}</button>
						if (
							s === "="
						) return <button key={i} className="operation" onClick={() => calculate()}>{s}</button>
						if (s === "C") return <button key={i} className="clear" onClick={clear}>{s}</button>
						return <button key={i} className={s === 0 ? 'number zero' : 'number'} onClick={() => addSymbol(s)}>{s}</button>
					})
				}
			</div>
		</div>
	</div>
}
