const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 2 + 2,
}));

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <div className="stars" aria-hidden="true">
        {STARS.map((s) => (
          <span
            key={s.id}
            className="star"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="stage">
        <div className="stage-lights" aria-hidden="true">
          <div className="light light-left" />
          <div className="light light-center" />
          <div className="light light-right" />
        </div>

        <h1 className="title">
          <span className="title-emoji">🎵</span>
          냥이의 댄스 파티
          <span className="title-emoji">🎵</span>
        </h1>

        <main className="stage-main">{children}</main>

        <p className="subtitle">클릭해서 고양이와 함께 춤을!</p>
      </div>
    </div>
  );
};

export default Layout;
