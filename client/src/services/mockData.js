// Mock data for development
import { format, addDays, subDays } from 'date-fns';

const today = new Date();

export const mockTodos = [
  {
    id: '1',
    title: 'Review project architecture',
    description: 'Go through the technical documentation and finalize the architecture decisions',
    date: format(today, 'yyyy-MM-dd'),
    priority: 'high',
    status: 'in-progress',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Team standup meeting',
    description: 'Daily sync with the development team',
    date: format(today, 'yyyy-MM-dd'),
    priority: 'medium',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Complete API documentation',
    description: 'Finish writing the REST API specifications',
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    priority: 'high',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Code review',
    description: 'Review pull requests from team members',
    date: format(addDays(today, 1), 'yyyy-MM-dd'),
    priority: 'medium',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '5',
    title: 'Update project dependencies',
    description: 'Check and update npm packages to latest stable versions',
    date: format(addDays(today, 2), 'yyyy-MM-dd'),
    priority: 'low',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '6',
    title: 'Client presentation',
    description: 'Present the MVP demo to the client',
    date: format(addDays(today, 3), 'yyyy-MM-dd'),
    priority: 'high',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '7',
    title: 'Setup CI/CD pipeline',
    description: 'Configure automated testing and deployment',
    date: format(subDays(today, 1), 'yyyy-MM-dd'),
    priority: 'medium',
    status: 'completed',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '8',
    title: 'Database optimization',
    description: 'Add indexes and optimize slow queries',
    date: format(subDays(today, 2), 'yyyy-MM-dd'),
    priority: 'high',
    status: 'completed',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let todos = [...mockTodos];
let nextId = 9;

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export { todos, nextId, delay };
