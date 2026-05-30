import React from 'react';
import { Award, Trophy, Star, Medal } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: 'Hackathon Participant',
      description: 'Active participant in various technology hackathons, collaborating with teams to build innovative solutions under time constraints.',
      color: 'from-amber-400 to-orange-500',
      tags: ['Team Work', 'Innovation'],
    },
    {
      icon: Star,
      title: 'Technology Events',
      description: 'Engaged in tech conferences, workshops, and seminars to stay updated with emerging technologies and industry trends.',
      color: 'from-sky-400 to-sky-600',
      tags: ['Learning', 'Networking'],
    },
    {
      icon: Award,
      title: 'AI & Web Development',
      description: 'Developed multiple projects combining AI capabilities with modern web technologies to create impactful applications.',
      color: 'from-blue-600 to-blue-800',
      tags: ['AI', 'Web Dev'],
    },
    {
      icon: Medal,
      title: 'Problem Solving',
      description: 'Passionate about tackling complex challenges and finding creative solutions through code and innovation.',
      color: 'from-sky-500 to-blue-700',
      tags: ['Critical Thinking', 'Innovation'],
    },
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-sky-50/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Achievements & <span className="bg-gradient-to-r from-sky-500 to-blue-900 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-900 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Milestones and accomplishments in my learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <Card
                key={index}
                className="border-2 border-gray-100 hover:border-sky-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-white group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-sky-50 to-blue-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <CardContent className="p-6 relative">
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-sky-600 transition-colors duration-300">
                        {achievement.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {achievement.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {achievement.tags.map((tag, tagIndex) => (
                          <Badge
                            key={tagIndex}
                            variant="secondary"
                            className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-sky-50 to-blue-50 text-gray-700 border border-sky-200"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;