import './styles/global.css';
import { useAnimation } from './hooks/useAnimation';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import Layout from './components/Layout';

function App() {
  const { isPlaying, toggle, speed, setSpeed } = useAnimation();

  return (
    <Layout>
      <div
        className="cat-stage"
        onClick={toggle}
        role="button"
        tabIndex={0}
        aria-label="고양이 클릭하여 댄스 시작/정지"
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggle()}
      >
        <DancingCat isPlaying={isPlaying} speed={speed} />
      </div>

      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </Layout>
  );
}

export default App;
