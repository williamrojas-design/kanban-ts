import { createContext } from 'react';
import type {KanbanContextType} from '../types/kanban.ts';

export const KanbanContext = createContext<KanbanContextType | null>(null);

