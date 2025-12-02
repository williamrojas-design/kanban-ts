import { useState } from 'react';
import { KanbanProvider } from '../src/context/KanbanProvider.tsx';
import { Board } from './components/board/Board.tsx';
import { SearchFilter } from './components/searchFilter/SearchFilter.tsx';
import './App.css';

function App() {
  const [filterTerm, setFilterTerm] = useState('');

  return (

    <KanbanProvider>
      <div className="app-container">
        
        <header className="app-header">
          <h1 className="app-title">Kanban Board</h1>
          <SearchFilter onFilter={setFilterTerm} />
        </header>

        <main className="app-main">
          <Board filterTerm={filterTerm} />
        </main>
        
      </div>
    </KanbanProvider>
  );
}

export default App;
