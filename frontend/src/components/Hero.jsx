import React from 'react';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const Hero = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-sky-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto">
        <div className="flex flex-col items-center text-center space-y-8 animate-fade-in">
          {/* Profile Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-blue-900 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <Avatar className="relative w-32 h-32 md:w-40 md:h-40 border-4 border-white shadow-2xl ring-4 ring-sky-100">
              <AvatarImage src="/placeholder-profile.jpg" alt="Om Kalyankar" />
              <AvatarFallback className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-sky-400 to-blue-900 text-white">
                OK
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight">
            Hi, I'm <span className="bg-gradient-to-r from-sky-500 to-blue-900 bg-clip-text text-transparent">Om Kalyankar</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-600 font-medium max-w-3xl">
            AI Enthusiast | Web Developer | Problem Solver
          </p>

          {/* Description */}
          <p className="text-base md:text-lg text-gray-500 max-w-2xl leading-relaxed">
            Computer Science Engineering student at MIT ADT University, passionate about building innovative solutions with AI and modern web technologies.
          </p>

          {/* Social Links & CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Get In Touch
              <Mail className="ml-2 h-5 w-5" />
            </Button>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                className="border-2 border-gray-300 hover:border-sky-500 hover:bg-sky-50 transition-all duration-300"
                asChild
              >
                <a href="https://github.com/Om-18122006" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-2 border-gray-300 hover:border-sky-500 hover:bg-sky-50 transition-all duration-300"
                asChild
              >
                <a href="https://www.linkedin.com/in/om-kalyankar-9a3154247" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-2 border-gray-300 hover:border-sky-500 hover:bg-sky-50 transition-all duration-300"
                asChild
              >
                <a href="mailto:Omkalyankar2006@gmail.com">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ArrowDown className="h-6 w-6 text-gray-400" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;