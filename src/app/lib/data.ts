// This file acts as a mock database for the prototype.
// In a real application, this would be replaced with a proper database like Firestore, Prisma, etc.

type User = {
  id: string;
  organizationName: string;
  organizationType: 'school' | 'college' | 'university' | 'government_body';
  email: string;
  password?: string; // Should be hashed in a real app
};

export type PaperRequest = {
    id: string;
    organizationName: string;
    organizationType: 'school' | 'college' | 'university' | 'government_body';
    subject: string;
    class: string;
    marks: number;
    syllabus: string;
};

let users: User[] = [
    {
        id: '1',
        organizationName: 'Chief Exam Cell',
        organizationType: 'government_body',
        email: 'dk3624897@gmail.com',
        password: 'IEEC2026',
    },
    {
        id: '2',
        organizationName: 'Delhi Public School',
        organizationType: 'school',
        email: 'dps@example.com',
        password: 'password123',
    },
    {
        id: '3',
        organizationName: 'Mumbai University',
        organizationType: 'university',
        email: 'mu@example.com',
        password: 'password123',
    },
];
let paperRequests: PaperRequest[] = [
    {
        id: 'req1',
        organizationName: 'Kendriya Vidyalaya',
        organizationType: 'school',
        subject: 'Mathematics',
        class: '10th Standard',
        marks: 80,
        syllabus: 'Topics include: Real Numbers, Polynomials, Pair of Linear Equations in Two Variables, Quadratic Equations, Arithmetic Progressions, Triangles, Coordinate Geometry, Introduction to Trigonometry, Statistics, and Probability.'
    }
];

// --- User Functions ---
export async function getRegisteredUsers(): Promise<User[]> {
  return Promise.resolve(users);
}

export async function getUser(email: string): Promise<User | undefined> {
  const lowerCaseEmail = email.toLowerCase();
  return Promise.resolve(users.find(user => user.email.toLowerCase() === lowerCaseEmail));
}

export async function createUser(user: User): Promise<User> {
  const newUser = { ...user, email: user.email.toLowerCase() };
  users.push(newUser);
  return Promise.resolve(newUser);
}

// --- Paper Request Functions ---
export async function getPaperRequests(): Promise<PaperRequest[]> {
    return Promise.resolve(paperRequests);
}

export async function getPaperRequestsByOrg(organizationName: string): Promise<PaperRequest[]> {
    return Promise.resolve(paperRequests.filter(req => req.organizationName === organizationName));
}

export async function createPaperRequest(request: PaperRequest): Promise<PaperRequest> {
    paperRequests.push(request);
    return Promise.resolve(request);
}
