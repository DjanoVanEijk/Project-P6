import '../App.css';

const StartScreen = () => {
  return (
    <main className="start-screen">
      <div className="start-content">
        <h1 className="logo">GAME NAAM</h1>
        <nav className="start-menu">
          <button className="menu-button" type="button">
            Start
          </button>
          <button className="menu-button" type="button">
            Opties
          </button>
          <button className="menu-button" type="button">
            Credits
          </button>
        </nav>
      </div>
    </main>
  );
};

export default StartScreen;
