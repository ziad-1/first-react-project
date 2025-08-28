import './heroSection.css';
export default function MainHeader() {
  return (
    <div className="mainHeader">
      <div className="container">
      <header className="col-12 border-bottom py-4 text-white d-flex align-items-center justify-content-between">
        <h3>audiophile</h3>
        <nav className="d-flex align-items-center justify-content-center gap-5">
          <a className="text-decoration-none text-white" href="">HOME</a>
          <a className="text-decoration-none text-white" href="">HEADPHONES</a>
          <a className="text-decoration-none text-white" href="">SPEAKERS</a>
          <a className="text-decoration-none text-white" href="">EARPHONES</a>
        </nav>
        <svg xmlns="http://www.w3.org/2000/svg" width="23px" height="20px" viewBox="0 0 32 32">
            <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                <path d="M6 6h24l-3 13H9m18 4H10L5 2H2" />
                <circle cx="25" cy="27" r="2" />
                <circle cx="12" cy="27" r="2" />
            </g>
        </svg>
      </header>
    </div>
    </div>
  );
}
