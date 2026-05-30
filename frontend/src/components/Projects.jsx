import React from 'react';
import { ExternalLink, Github, Code2, Sparkles, Rocket } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Projects = () => {
  const projects = [
    {
      title: 'MIT ADT Student Super Portal',
      description: 'A comprehensive student portal built to streamline academic activities, resources, and communication for MIT ADT University students.',
      icon: Rocket,
      technologies: ['React', 'Node.js', 'MongoDB'],
      github: 'https://github.com/Om-18122006',
      color: 'from-sky-400 to-sky-600',
    },
    {
      title: 'AI-Based Web Applications',
      description: 'Building innovative web applications powered by artificial intelligence to solve real-world problems and enhance user experiences.',
      icon: Sparkles,
      technologies: ['Python', 'AI/ML', 'JavaScript'],
      github: 'https://github.com/Om-18122006',
      color: 'from-blue-600 to-blue-800',
    },
    {
      title: 'Hackathon Projects',
      description: 'Collection of innovative solutions developed during various hackathons, showcasing rapid prototyping and creative problem-solving skills.',
      icon: Code2,
      technologies: ['React', 'Next.js', 'APIs'],
      github: 'https://github.com/Om-18122006',
      color: 'from-sky-500 to-blue-700',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="bg-gradient-to-r from-sky-500 to-blue-900 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-900 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Explore some of my recent work and contributions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Card
                key={index}
                className="border-2 border-gray-100 hover:border-sky-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-white group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-50 to-blue-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <CardHeader>
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-sky-600 transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="px-3 py-1 text-xs font-medium bg-sky-50 text-sky-700 border border-sky-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-2 border-sky-200 hover:bg-sky-50 hover:border-sky-400 transition-all duration-200"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-2 border-blue-200 hover:bg-blue-50 hover:border-blue-400 transition-all duration-200"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View
                      </a>
                    </Button>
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

export default Projects;