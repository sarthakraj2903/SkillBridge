
export interface CourseRecommendation {
    name: string;
    platform: string;
    url: string;
}

export interface LearningStep {
    step: number;
    title: string;
    description: string;
    courseRecommendation: CourseRecommendation;
    duration: string;
}

export interface AnalysisResult {
    extractedSkills: string[];
    marketSkills: string[];
    skillGaps: string[];
    learningPath: LearningStep[];
}
