import React from 'react';
import { Sparkles, Target, Rocket } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const About = () => {
  const highlights = [
    {
      icon: Sparkles,
      title: 'Passionate Learner',
      description: 'Always eager to explore new technologies and build impactful solutions',
    },
    {
      icon: Target,
      title: 'Problem Solver',
      description: 'Love tackling complex challenges with innovative approaches',
    },
    {
      icon: Rocket,
      title: 'Active Participant',
      description: 'Engaged in hackathons and technology events to grow and collaborate',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-sky-50/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="bg-gradient-to-r from-sky-500 to-blue-900 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-900 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Description */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a passionate Computer Science Engineering student at MIT ADT University with a deep interest in
              <span className="font-semibold text-sky-600"> Artificial Intelligence</span>,
              <span className="font-semibold text-blue-900"> Web Development</span>, and
              <span className="font-semibold text-sky-600"> Emerging Technologies</span>.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              My journey in tech is driven by curiosity and the desire to create solutions that make a difference.
              I've participated in various hackathons and technology events, constantly pushing my boundaries and learning from every experience.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I believe in the power of AI tools to democratize software development, making it accessible to everyone—whether they code or not.
              This portfolio itself showcases how modern AI can help bring ideas to life quickly and efficiently.
            </p>
          </div>

          {/* Right: Highlights */}
          <div className="space-y-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  className="border-2 border-transparent hover:border-sky-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-white"
                >
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-sky-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;