import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const About = () => {
  return (
    <div className='mt-20'>
      <Navbar/>
          <div className=" mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">About Us</h1>
      <p className="text-lg leading-relaxed mb-4">
        Welcome to <span className="font-semibold">BookStore</span>, your
        trusted destination for discovering, exploring, and enjoying books of
        all genres. We believe that books are more than just stories—they are
        gateways to knowledge, imagination, and inspiration.
      </p>
      <p className="text-lg leading-relaxed mb-4">
        Our mission is to make reading accessible and enjoyable for everyone.
        Whether you’re a student looking for academic resources, a professional
        seeking self-growth, or simply a book lover in search of your next
        adventure, we’ve got something for you.
      </p>
      <p className="text-lg leading-relaxed mb-4">
        At BookStore, we offer a wide collection of free and premium titles,
        curated recommendations, and a seamless browsing experience. We are
        passionate about building a community of readers who share ideas,
        stories, and knowledge.
      </p>
      <p className="text-lg leading-relaxed">
        Thank you for choosing BookStore. Let’s turn the page together and
        explore the world of books!
      </p>
    </div>
      <Footer/>
    </div>
  )
}

export default About
