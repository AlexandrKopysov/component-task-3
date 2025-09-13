import { useState } from "react"
import "./app.css"
import style from "./calc.module.css"

export const App = () => {

	const symbols = [7, 8, 9, "C", 4, 5, 6, "+", 1, 2, 3, "-", 0, "="]
	const [resultRow, setResultRow] = useState("0")

	function addSymbol(symbol) {
		if (
			(symbol === "+" || symbol === "-")
			&& (resultRow[resultRow.length - 1] === symbol || resultRow.length === 1)
		) return
		setResultRow(resultRow === "0" ? `${symbol}` : `${resultRow}${symbol}`)
	}

	function clear() {
		setResultRow("0")
	}

	function calculate() {
		try {
			const parts = resultRow.split(/(?=[+-])/);
			return parts.reduce((acc, part) => {
			if (part.startsWith('+')) {
				return acc + parseInt(part.slice(1));
			} else if (part.startsWith('-')) {
				return acc - parseInt(part.slice(1));
			} else {
				return acc + parseInt(part);
			}
		}, 0);
		} catch (e) {
			console.log(e)
			return 0
		}
	}

	function equal() {
		setResultRow(calculate(resultRow))
	}

	return <div className="app">
		<div className={style.calculator}>
			<div className={style.display}>{resultRow}</div>
			<div className={style.buttons}>
				{
					symbols.map((s, i) => {
						if (
							s === "+"
							|| s === "-"
						) return <button
							key={i}
							className={style.operation}
							onClick={() => addSymbol(s)}
						>{s}</button>
						if (s === "=") return <button
							key={i}
							className={style.operation}
							onClick={() => equal()}
						>{s}</button>
						if (s === "C") return <button
							key={i}
							className={style.clear}
							onClick={clear}
						>{s}</button>
						return <button
							key={i}
							className={s === 0 ? style.zero : style.number}
							onClick={() => addSymbol(s)}
						>{s}</button>
					})
				}
			</div>
		</div>
	</div>
}
