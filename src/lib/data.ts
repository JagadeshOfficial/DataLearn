import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback for safety, though this should not happen if IDs are correct.
        return {
            id: 'fallback',
            description: 'Fallback image',
            imageUrl: 'https://picsum.photos/seed/fallback/600/400',
            imageHint: 'placeholder',
        };
    }
    return image;
};

export type Course = {
    id: string;
    title: string;
    description: string;
    thumbnail: ImagePlaceholder;
    instructor: {
        name: string;
        avatar: ImagePlaceholder;
    };
    duration: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    lessons: Lesson[];
    whatYouWillLearn: string[];
    requirements: string[];
};

export type Lesson = {
    id: string;
    title: string;
    description: string;
    videoUrl: string; // Placeholder for Firebase URL
    resources: Resource[];
};

export type Resource = {
    name: string;
    url: string;
};

export type User = {
    name: string;
    email: string;
    profilePicture: ImagePlaceholder;
    inProgressCourses: string[]; // array of course IDs
    completedCourses: string[]; // array of course IDs
};

export const courses: Course[] = [
    {
        id: 'python-for-ds',
        title: 'Python for Data Science',
        description: 'Master the fundamentals of Python and its application in data science. From variables to data structures, this course covers it all.',
        thumbnail: getImage('course-thumb-1'),
        instructor: {
            name: 'Jane Doe',
            avatar: getImage('instructor-pic-1'),
        },
        duration: '8 hours',
        level: 'Beginner',
        whatYouWillLearn: [
            'Python basics: variables, data types, and operators.',
            'Data structures: lists, tuples, dictionaries.',
            'Control flow: if statements and loops.',
            'Introduction to NumPy and Pandas.'
        ],
        requirements: [
            'No prior programming experience needed.',
            'A computer with internet access.'
        ],
        lessons: [
            {
                id: 'intro-to-python',
                title: 'Introduction to Python',
                description: 'Get started with the basics of Python programming language.',
                videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                resources: [{ name: 'Setup Guide', url: '#' }]
            },
            {
                id: 'data-structures',
                title: 'Python Data Structures',
                description: 'Learn about lists, tuples, sets, and dictionaries.',
                videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
                resources: [{ name: 'Cheatsheet', url: '#' }]
            },
        ],
    },
    {
        id: 'ml-foundations',
        title: 'Machine Learning Foundations',
        description: 'Dive into the core concepts of machine learning, including supervised and unsupervised learning models.',
        thumbnail: getImage('course-thumb-2'),
        instructor: {
            name: 'John Smith',
            avatar: getImage('instructor-pic-2'),
        },
        duration: '12 hours',
        level: 'Intermediate',
        whatYouWillLearn: [
            'Supervised vs. Unsupervised Learning.',
            'Linear Regression and Logistic Regression.',
            'Decision Trees and Random Forests.',
            'Model evaluation techniques.'
        ],
        requirements: [
            'Basic understanding of Python.',
            'Familiarity with high school level math.'
        ],
        lessons: [
            {
                id: 'supervised-learning',
                title: 'Supervised Learning',
                description: 'Learn about regression and classification.',
                videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                resources: [{ name: 'Slides', url: '#' }]
            },
        ],
    },
    {
        id: 'data-viz-tableau',
        title: 'Data Visualization with Tableau',
        description: 'Create beautiful and insightful data visualizations with Tableau.',
        thumbnail: getImage('course-thumb-3'),
        instructor: {
            name: 'Jane Doe',
            avatar: getImage('instructor-pic-1'),
        },
        duration: '6 hours',
        level: 'Beginner',
        whatYouWillLearn: [
            'Connecting to data sources.',
            'Creating various chart types.',
            'Building interactive dashboards.',
            'Sharing your visualizations.'
        ],
        requirements: [
            'No prior experience with Tableau is required.'
        ],
        lessons: [
             {
                id: 'tableau-basics',
                title: 'Tableau Basics',
                description: 'Learn the Tableau interface and how to connect to data.',
                videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
                resources: [{ name: 'Sample Data', url: '#' }]
            },
        ],
    },
    {
        id: 'deep-learning',
        title: 'Deep Learning Specialization',
        description: 'Explore neural networks, convolutional networks, and recurrent networks.',
        thumbnail: getImage('course-thumb-4'),
        instructor: {
            name: 'John Smith',
            avatar: getImage('instructor-pic-2'),
        },
        duration: '20 hours',
        level: 'Advanced',
        whatYouWillLearn: [
            'Fundamentals of Neural Networks.',
            'Building CNNs for image recognition.',
            'Understanding RNNs for sequence data.',
            'Introduction to TensorFlow and Keras.'
        ],
        requirements: [
            'Solid Machine Learning foundations.',
            'Strong Python programming skills.'
        ],
        lessons: [],
    },
    {
        id: 'sql-for-da',
        title: 'SQL for Data Analysis',
        description: 'Learn to extract and analyze data from databases using SQL.',
        thumbnail: getImage('course-thumb-5'),
        instructor: {
            name: 'Jane Doe',
            avatar: getImage('instructor-pic-1'),
        },
        duration: '7 hours',
        level: 'Beginner',
        whatYouWillLearn: [
            'Writing basic to advanced SQL queries.',
            'Joining multiple tables.',
            'Using aggregate functions.',
            'Subqueries and window functions.'
        ],
        requirements: [
            'No prior database experience needed.'
        ],
        lessons: [],
    },
    {
        id: 'big-data-spark',
        title: 'Big Data with Apache Spark',
        description: 'Process large-scale datasets efficiently with Apache Spark.',
        thumbnail: getImage('course-thumb-6'),
        instructor: {
            name: 'John Smith',
            avatar: getImage('instructor-pic-2'),
        },
        duration: '15 hours',
        level: 'Advanced',
        whatYouWillLearn: [
            'Spark architecture and RDDs.',
            'Working with DataFrames and Spark SQL.',
            'Introduction to Spark Streaming.',
            'Machine Learning with MLlib.'
        ],
        requirements: [
            'Experience with Python or Scala.',
            'Understanding of distributed systems concepts.'
        ],
        lessons: [],
    },
];

export const user: User = {
    name: 'Alex Ray',
    email: 'alex.ray@example.com',
    profilePicture: getImage('profile-pic'),
    inProgressCourses: ['python-for-ds', 'ml-foundations'],
    completedCourses: ['sql-for-da'],
};

export function getCourseById(id: string): Course | undefined {
    return courses.find(course => course.id === id);
}

export function getLessonById(course: Course, lessonId: string): Lesson | undefined {
    return course.lessons.find(lesson => lesson.id === lessonId);
}
