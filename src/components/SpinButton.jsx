export default function SpinButton({ onClick, disabled }) {
  return (
    <button 
      className="spin-button" 
      onClick={onClick}
      disabled={disabled}
    >
      {disabled ? 'SPINNING...' : 'SPIN →'}
    </button>
  )
}
