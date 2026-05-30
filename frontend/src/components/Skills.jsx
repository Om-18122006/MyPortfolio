import React from 'react';
import { Code2, Palette, Server, Brain, Database, GitBranch } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend Development',
      color: 'from-sky-400 to-sky-600',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
    },
    {
      icon: Server,
      title: 'Backend Development',
      color: 'from-blue-700 to-blue-900',
      skills: ['Node.js', 'Python', 'REST APIs'],
    },
    {
      icon: Brain,
      title: 'AI & Machine Learning',
      color: 'from-sky-500 to-blue-700',
      skills: ['AI Tools', 'Machine Learning', 'Problem Solving'],
    },
    {
      icon: GitBranch,
      title: 'Tools & Technologies',
      color: 'from-blue-600 to-sky-600',
      skills: ['Git', 'GitHub', 'Version Control'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="bg-gradient-to-r from-sky-500 to-blue-900 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-900 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            A diverse skill set spanning modern web technologies, AI, and development tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                className="border-2 border-gray-100 hover:border-sky-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-white group"
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="secondary"
                        className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-sky-50 to-blue-50 text-gray-700 border border-sky-200 hover:border-sky-400 hover:shadow-md transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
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

export default Skills;