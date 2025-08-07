import React from'react';
import useWindowSize from '../hooks/usewindowsize';

const Home = () => {
    const { width, height } = useWindowSize();

    return (
        <div style={{ padding: '2rem'}}>
            <h1>Welcome to My Portfolio</h1>
            <p>Window size: {width} x {height}</p>
            <p><strong>This is a simple portfolio page built with React.</strong></p>
        </div>
    );
};


export default Home;