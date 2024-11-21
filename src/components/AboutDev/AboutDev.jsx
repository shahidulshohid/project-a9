import React from 'react';

const AboutDev = () => {
    return (
        <div className='my-24 w-[800px] mx-auto'>
        <h1 className='text-3xl font-bold text-center'>About Developer</h1>
        <p className='my-5 text-lg text-gray-500 text-center'>
          Welcome to Discount PRO! This application is designed to help users discover the best discount coupons for popular e-commerce platforms in Bangladesh. 
        </p>
        <section>
          <h2 className='text-2xl font-semibold text-center'>About the Developer</h2>
          <p className='my-2 text-lg text-gray-500 text-center'>
            Hi, I am [Shaidul islam], a passionate web developer with a focus on creating efficient and user-friendly applications. 
            I aim to solve real-world problems through innovative digital solutions.
          </p>
        </section>
        <section>
          <h2 className='text-2xl font-semibold text-center'>Development Process</h2>
          <p className='my-2 text-lg text-gray-500 text-center'>
            The app is built using modern web technologies including React for the frontend and Firebase for authentication and data management. 
            The goal was to create a seamless experience for users to find and use discount coupons effortlessly.
          </p>
        </section>
        <footer>
          <p className='text-center'>Contact: <a href="shahidulislam@gmail.com">your-email@example.com</a></p>
        </footer>
      </div>
    );
};

export default AboutDev;