import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import About    from './components/About';
import Projects from './components/Projects';
import Contact  from './components/Contact';
import './App.css';

const App = () => (
  <div style={{ background: '#050508', minHeight: '100vh' }}>
    <Navbar />
    <Hero />
    <About />
    <Projects />
    <Contact />
  </div>
);

export default App;