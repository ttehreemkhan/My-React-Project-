import React from 'react';
import './Blog.css';

function Blog() {
  return (
    <div className="blog-section">
      <div className="blog-join">
        <h1 className="blog-title">Join Gravity Team</h1>
        <div className="blog-content">
          <p>
            Join our community of innovators, problem solvers and owners who apply scientific
            discovery techniques to make crypto markets a better place for everyone.
          </p>
          <p>
            As we emphasize it in our name – Gravity Team, we are a team. A team of bright,
            talented people, each masters of their specialty, curious about the world and eager
            to solve the new exciting cryptocurrency market problems, build cool stuff and have
            fun whilst doing so!
          </p>
        </div>
        <p className="blog-link">Learn more about working with us</p>
      </div>

      <div className="blog-contact">
        <h1 className="blog-title">Contact Us</h1>
        <p>
          We are always open to discuss new value-adding partnerships. Do reach out if you are
          an exchange or a project looking for liquidity; an algorithmic trader or a software
          developer looking to improve the markets with us or just have a great idea you can’t
          wait to share with us!
        </p>
        <button className="contact-btn">GET IN TOUCH</button>
      </div>
    </div>
  );
}

export default Blog;
