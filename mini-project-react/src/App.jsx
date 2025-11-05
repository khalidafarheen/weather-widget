// import './App.css'
// import SearchBox from "./SearchBox"
// import InfoBox from './InfoBox';
// import WeatherApp from './WeatherApp';
// import { motion } from 'framer-motion';


// function App() {
//   return (
//     <>
//     <WeatherApp/>
//     </>
//   );
// }

// export default App;
import './App.css';
import WeatherApp from './WeatherApp';
import { motion } from 'framer-motion';

function App() {
  return (
    <motion.div
      className="app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Moving Background Animation */}
      <div className="background-image"></div>

      {/* Weather App Content with Motion */}
      <motion.div
        className="content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <WeatherApp />
      </motion.div>
    </motion.div>
  );
}

export default App;
