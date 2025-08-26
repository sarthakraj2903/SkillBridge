
import React from 'react';
import type { AnalysisResult, LearningStep } from '../types';
import { LightbulbIcon, GraduationCapIcon, ExternalLinkIcon } from './icons';

interface AnalysisReportProps {
  result: AnalysisResult;
}

const SkillBadge: React.FC<{ skill: string }> = ({ skill }) => (
  <span className="inline-block bg-base-300 text-brand-primary text-sm font-medium mr-2 mb-2 px-3 py-1 rounded-full">
    {skill}
  </span>
);

const LearningPathStep: React.FC<{ step: LearningStep, isLast: boolean }> = ({ step, isLast }) => (
    <div className="relative pl-8 sm:pl-12 py-6 group">
        {!isLast && <div className="absolute top-0 left-4 h-full w-0.5 bg-base-300 group-hover:bg-brand-primary transition-colors duration-300"></div>}
        <div className="absolute top-8 left-0 transform -translate-y-1/2 flex items-center justify-center bg-base-200 rounded-full h-8 w-8 text-brand-primary ring-4 ring-base-100">
            <GraduationCapIcon className="w-5 h-5"/>
        </div>
        <div className="bg-base-200 p-6 rounded-lg shadow-lg hover:shadow-brand-primary/20 transition-shadow duration-300">
            <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-bold text-lg text-slate-100">{step.step}. {step.title}</h4>
                    <p className="text-slate-400 text-sm mt-1">Estimated duration: {step.duration}</p>
                </div>
            </div>
            <p className="mt-4 text-slate-300">{step.description}</p>
            <div className="mt-4 bg-base-300/50 p-4 rounded-md">
                <h5 className="font-semibold text-slate-200">Recommended Course:</h5>
                <a 
                    href={step.courseRecommendation.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center text-brand-primary hover:text-brand-secondary transition-colors duration-200 mt-2"
                >
                    {step.courseRecommendation.name} on {step.courseRecommendation.platform}
                    <ExternalLinkIcon className="w-4 h-4 ml-2" />
                </a>
            </div>
        </div>
    </div>
);

const AnalysisReport: React.FC<AnalysisReportProps> = ({ result }) => {
  return (
    <div className="space-y-12 animate-fade-in">
        {/* Skills Summary */}
        <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4 flex items-center">
                <LightbulbIcon className="w-6 h-6 mr-3 text-brand-primary" />
                Skills Analysis
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-base-200 p-6 rounded-lg shadow-md">
                    <h3 className="font-semibold text-lg text-green-400 mb-3">Your Extracted Skills</h3>
                    <div>
                        {result.extractedSkills.length > 0 ? result.extractedSkills.map(s => <SkillBadge key={s} skill={s} />) : <p className="text-slate-400">No skills extracted.</p>}
                    </div>
                </div>
                <div className="bg-base-200 p-6 rounded-lg shadow-md">
                    <h3 className="font-semibold text-lg text-blue-400 mb-3">Market-Demanded Skills</h3>
                    <div>
                        {result.marketSkills.map(s => <SkillBadge key={s} skill={s} />)}
                    </div>
                </div>
            </div>
            <div className="bg-base-200 mt-8 p-6 rounded-lg shadow-md">
                <h3 className="font-semibold text-lg text-amber-400 mb-3">Your Skill Gaps</h3>
                <div>
                    {result.skillGaps.length > 0 ? result.skillGaps.map(s => <SkillBadge key={s} skill={s} />) : <p className="text-green-400 font-semibold">Great news! No significant skill gaps were identified for this role.</p>}
                </div>
            </div>
        </section>

        {/* Learning Path */}
        <section>
            <h2 className="text-2xl font-bold text-slate-100 mb-4 flex items-center">
                <GraduationCapIcon className="w-7 h-7 mr-3 text-brand-primary" />
                Your Personalized Learning Path
            </h2>
            <div>
                {result.learningPath.sort((a,b) => a.step - b.step).map((step, index) => (
                    <LearningPathStep key={step.step} step={step} isLast={index === result.learningPath.length - 1} />
                ))}
            </div>
        </section>
    </div>
  );
};

export default AnalysisReport;
