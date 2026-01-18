const { useState } = React;

// Helper functions
const toNumber = (value) => {
	const num = Number(value);
	return Number.isFinite(num) ? num : null;
};

const modSumSquare = (a, b) => {
	if (b === 0) return null;
	return (a % b) + (a + b) ** 2;
};

const safeDivide = (a, b) => {
	if (b === 0) return null;
	return a / b;
};

const evenOdd = (n) => (Number.isInteger(n) ? (n % 2 === 0 ? 'Even' : 'Odd') : null);

class ResultPanel extends React.Component {
	render() {
		const { title, value, error } = this.props;
		return (
			<div className="result">
				<div className="result-title">{title}</div>
				{error ? <div className="bad">{error}</div> : <div className="ok">{value}</div>}
			</div>
		);
	}
}

function App() {
	const [a, setA] = useState('');
	const [b, setB] = useState('');
	const [op, setOp] = useState('add');
	const [evenOddInput, setEvenOddInput] = useState('');

	const aNum = toNumber(a);
	const bNum = toNumber(b);

	let arithmeticValue = '';
	let arithmeticError = '';

	if (a === '' || b === '') {
		arithmeticError = 'Enter both numbers to calculate.';
	} else if (aNum === null || bNum === null) {
		arithmeticError = 'Please enter valid numbers.';
	} else {
		switch (op) {
			case 'add':
				arithmeticValue = aNum + bNum;
				break;
			case 'sub':
				arithmeticValue = aNum - bNum;
				break;
			case 'mul':
				arithmeticValue = aNum * bNum;
				break;
			case 'div':
				arithmeticValue = safeDivide(aNum, bNum);
				if (arithmeticValue === null) arithmeticError = 'Division by zero is not allowed.';
				break;
			case 'mod_sum_square':
				arithmeticValue = modSumSquare(aNum, bNum);
				if (arithmeticValue === null) arithmeticError = 'Second number cannot be 0 for modulo.';
				break;
			default:
				arithmeticError = 'Select a valid operator.';
		}
	}

	const evenOddNum = toNumber(evenOddInput);
	let evenOddValue = '';
	let evenOddError = '';

	if (evenOddInput === '') {
		evenOddError = 'Enter a number to check even/odd.';
	} else if (evenOddNum === null || !Number.isInteger(evenOddNum)) {
		evenOddError = 'Enter a valid integer.';
	} else {
		evenOddValue = evenOdd(evenOddNum);
	}

	return (
		<div className="app">
			<header className="header">
				<h1>React Multi Calculator</h1>
				<p className="subtitle">Addition, Subtraction, Multiplication, Division, Mod_sum_square, Even/Odd</p>
			</header>

			<section className="card">
				<h2>Arithmetic & Mod_sum_square</h2>
				<div className="row">
					<div className="field">
						<label className="label" htmlFor="a">First Number</label>
						<input
							id="a"
							className="input"
							type="number"
							value={a}
							onChange={(e) => setA(e.target.value)}
							placeholder="e.g., 12"
						/>
					</div>
					<div className="field">
						<label className="label" htmlFor="b">Second Number</label>
						<input
							id="b"
							className="input"
							type="number"
							value={b}
							onChange={(e) => setB(e.target.value)}
							placeholder="e.g., 5"
						/>
					</div>
					<div className="field">
						<label className="label" htmlFor="op">Operator</label>
						<select id="op" className="input" value={op} onChange={(e) => setOp(e.target.value)}>
							<option value="add">Addition (+)</option>
							<option value="sub">Subtraction (-)</option>
							<option value="mul">Multiplication (×)</option>
							<option value="div">Division (÷)</option>
							<option value="mod_sum_square">Mod_sum_square</option>
						</select>
					</div>
				</div>

				<p className="hint">
					Mod_sum_square is computed as: (a % b) + (a + b)^2
				</p>

				<ResultPanel
					title="Result"
					value={arithmeticValue}
					error={arithmeticError}
				/>
			</section>

			<section className="card">
				<h2>Even / Odd Checker</h2>
				<div className="row">
					<div className="field">
						<label className="label" htmlFor="evenOdd">Number</label>
						<input
							id="evenOdd"
							className="input"
							type="number"
							value={evenOddInput}
							onChange={(e) => setEvenOddInput(e.target.value)}
							placeholder="e.g., 21"
						/>
					</div>
				</div>

				<ResultPanel
					title="Even/Odd"
					value={evenOddValue}
					error={evenOddError}
				/>
			</section>

			<footer className="footer">Built with React 18</footer>
		</div>
	);
}

window.App = App;
