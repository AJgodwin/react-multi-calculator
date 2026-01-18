const { useState } = React;

// Helper functions
const toNumber = (value) => {
	const num = Number(value);
	return Number.isFinite(num) ? num : null;
};

const safeDivide = (a, b) => {
	if (b === 0) return null;
	return a / b;
};

const sumSquareDigits = (digitsOnly) =>
	digitsOnly.split('').reduce((sum, d) => sum + Number(d) ** 2, 0);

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
	const [aInput, setAInput] = useState('');
	const [modValue, setModValue] = useState('');
	const [modError, setModError] = useState('');
	const [evenOddValue, setEvenOddValue] = useState('');
	const [evenOddError, setEvenOddError] = useState('');

	const aNum = toNumber(aInput);
	const bNum = aNum === null ? null : aNum - 15;

	const hasInput = aInput.trim() !== '';
	const hasValidNumber = aNum !== null;

	const addVal = hasValidNumber ? aNum + bNum : '';
	const subVal = hasValidNumber ? aNum - bNum : '';
	const mulVal = hasValidNumber ? aNum * bNum : '';
	const divVal = hasValidNumber ? safeDivide(aNum, bNum) : '';

	const expressionVal = hasValidNumber
		? safeDivide(aNum + bNum, aNum - bNum) * (aNum + bNum)
		: '';

	const expressionError =
		hasValidNumber && aNum - bNum === 0
			? 'Expression invalid because (a - b) = 0.'
			: '';

	const handleModSumSquare = () => {
		setModError('');
		setModValue('');
		if (!hasInput) {
			setModError('Enter a number first.');
			return;
		}
		const digits = aInput.replace(/\D/g, '');
		if (digits.length === 0) {
			setModError('No digits found to calculate.');
			return;
		}
		setModValue(sumSquareDigits(digits));
	};

	const handleEvenOdd = () => {
		setEvenOddError('');
		setEvenOddValue('');
		if (!hasInput) {
			setEvenOddError('Enter a number first.');
			return;
		}
		if (!hasValidNumber || !Number.isInteger(aNum)) {
			setEvenOddError('Enter a valid integer.');
			return;
		}
		setEvenOddValue(evenOdd(aNum));
	};

	return (
		<div className="app">
			<header className="header">
				<h1>React Expression Calculator</h1>
				<p className="subtitle">Add, Subtract, Multiply, Divide + Expression Evaluation</p>
			</header>

			<section className="card">
				<h2>Expression Inputs</h2>
				<div className="row row-2">
					<div className="field">
						<label className="label" htmlFor="a">Enter a</label>
						<input
							id="a"
							className="input"
							type="text"
							inputMode="numeric"
							pattern="[0-9]*"
							value={aInput}
							onChange={(e) => {
								setAInput(e.target.value);
								setModValue('');
								setModError('');
								setEvenOddValue('');
								setEvenOddError('');
							}}
							placeholder="e.g., 25"
						/>
					</div>
					<div className="field">
						<label className="label">Computed b = a - 15</label>
						<div className="pill">{hasValidNumber ? bNum : '-'}</div>
					</div>
				</div>

				{!hasInput && (
					<div className="result bad">Enter a value for a to compute results.</div>
				)}
				{hasInput && !hasValidNumber && (
					<div className="result bad">Please enter a valid number.</div>
				)}

				{hasValidNumber && (
					<div className="results-grid">
						<ResultPanel title="Addition (a+b)" value={addVal} />
						<ResultPanel title="Subtraction (a-b)" value={subVal} />
						<ResultPanel title="Multiplication (a×b)" value={mulVal} />
						<ResultPanel
							title="Division (a÷b)"
							value={divVal}
							error={divVal === null ? 'Division by zero is not allowed.' : ''}
						/>
						<ResultPanel
							title="Expression Result"
							value={expressionVal}
							error={expressionError}
						/>
					</div>
				)}
				<p className="hint">
					Expression: Result = (a + b) / (a - b) * (a + b), where b = a - 15
				</p>
			</section>

			<section className="card">
				<h2>MoD_Sum_square</h2>
				<p className="hint">
					Click to compute the sum of squares of digits of a.
				</p>
				<div className="btn-row">
					<button className="btn" type="button" onClick={handleModSumSquare}>
						MoD_Sum_square
					</button>
				</div>
				<ResultPanel title="Sum of squares" value={modValue} error={modError} />
			</section>

			<section className="card">
				<h2>Even_ODD</h2>
				<p className="hint">Click to check whether a is even or odd.</p>
				<div className="btn-row">
					<button className="btn" type="button" onClick={handleEvenOdd}>
						Even_ODD
					</button>
				</div>
				<ResultPanel title="Even/Odd" value={evenOddValue} error={evenOddError} />
			</section>

			<footer className="footer">Built with React 18</footer>
		</div>
	);
}

window.App = App;
