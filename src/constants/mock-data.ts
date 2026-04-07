import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 1,
        code: "CS101",
        name: "Introduction to Computer Science",
        department: "CS",
        description: "A foundational course in computer science, covering programming basics, algorithms, and data structures.",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        code: "CS202",
        name: "Advanced Web Development",
        department: "CS",
        description: "Learn modern web technologies including React, Node.js, and database management for scalable applications.",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        code: "MATH101",
        name: "Calculus I",
        department: "Math",
        description: "Differential and integral calculus of a single variable, with applications in physics and engineering.",
        createdAt: new Date().toISOString()
    },
    {
        id: 4,
        code: "MATH301",
        name: "Linear Algebra",
        department: "Math",
        description: "Vectors, matrices, systems of linear equations, vector spaces, and linear transformations.",
        createdAt: new Date().toISOString()
    },
    {
        id: 5,
        code: "ENG101",
        name: "Introduction to English Literature",
        department: "English",
        description: "An overview of major literary works in the English language, from early classics to modern pieces.",
        createdAt: new Date().toISOString()
    },
    {
        id: 6,
        code: "ENG205",
        name: "Creative Writing",
        department: "English",
        description: "A workshop-style course focusing on the techniques of fiction, poetry, and creative non-fiction.",
        createdAt: new Date().toISOString()
    }
];
