import * as motion from 'motion/react-client';

const HomePage = () => {
  return (
    <div>
      <motion.div
        className='box'
        initial={{ x: 0 }}
        animate={{ x: 200 }}
        // transition={{ delay: 2 }}
        // transition={{ duration: 2 }}
        // transition={{ ease: 'linear' }}
      />
    </div>
  );
};

export default HomePage;
