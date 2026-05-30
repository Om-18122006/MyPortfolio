import React from 'react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-sky-50/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-sky-500 to-blue-900 bg-clip-text text-transparent">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-500 to-blue-900 mx-auto rounded-full"></div>
        </div>

        <Card className="border-2 border-sky-200 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-sky-100/50 to-blue-100/50 rounded-full blur-3xl -z-0"></div>
          
          <CardContent className="p-8 md:p-10 relative">
            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-900 flex items-center justify-center shadow-lg">
                  <GraduationCap className="h-10 w-10 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    Bachelor of Technology
                  </h3>
                  <p className="text-xl text-sky-600 font-semibold">Computer Science Engineering</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-sky-50">
                      <MapPin className="h-5 w-5 text-sky-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg">MIT ADT University</p>
                      <p className="text-sm text-gray-500">Pune, Maharashtra</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                      <Calendar className="h-5 w-5 text-blue-700" />
                    </div>
                    <div>
                      <p className="font-semibold">Currently Pursuing</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-gray-600 leading-relaxed">
                    Focused on AI, Machine Learning, Web Development, and Emerging Technologies.
                    Actively participating in hackathons, tech events, and collaborative projects.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Education;