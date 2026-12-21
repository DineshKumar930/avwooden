import { motion } from 'framer-motion';
import './Loader.css';

export default function Loader() {
  return (
    <motion.div
      className="loader"
      exit={{ opacity: 0, y: '-100%' }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <motion.div
        className="loader-logo"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <img src="images/logo.png" alt="AV Wooden Craft" />
      </motion.div>
      <motion.div
        className="loader-bar"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />
      <p className="loader-text">Crafting excellence...</p>
    </motion.div>
  );
}