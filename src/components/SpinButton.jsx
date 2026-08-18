export default function SpinButton({ onClick, disabled }) {
  return (
    <button 
      className={`spin-button ${disabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="sparkle">✦</span>
      <span className="button-text">{disabled ? 'SPINNING...' : 'SPIN →'}</span>
      <span className="sparkle">✦</span>
    </button>
  )
}
