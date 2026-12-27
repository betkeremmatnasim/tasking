import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTasks } from './hooks/useTasks.js';
import { useSettings } from './hooks/useSettings.js';
import { applyFilters, isFiltered, sortTasks } from './lib/filters.js';
import ContextSwitcher from './components/ContextSwitcher.jsx';
import FilterBar from './components/FilterBar.jsx';
import TaskList from './components/TaskList.jsx';
import TaskModal from './components/TaskModal.jsx';
import EmptyState from './components/EmptyState.jsx';
import { PlusIcon } from './components/Icons.jsx';

export default function App() {
  const { tasks, addTask, updateTask, deleteTask, loadError } = useTasks();
  const { settings, setContext, updateFilters, resetFilters } = useSettings();
  const [modal, setModal] = useState(null); // null | { task: Task | null }
  const [toast, setToast] = useState(loadError ? 'הנתונים השמורים פגומים, התחלנו רשימה חדשה' : '');

  const ctx = settings.activeContext;
  const filters = settings.filters[ctx];

  const visible = useMemo(() => sortTasks(applyFilters(tasks, ctx, filters)), [tasks, ctx, filters]);
  const ctxTotal = useMemo(() => tasks.filter((t) => t.context === ctx).length, [tasks, ctx]);
  const counts = useMemo(
    () => ({
      business: tasks.filter((t) => t.context === 'business' && t.status !== 'done').length,
      personal: tasks.filter((t) => t.context === 'personal' && t.status !== 'done').length,
    }),
    [tasks]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (!e.altKey) return;
      if (e.code === 'Digit1') { e.preventDefault(); setContext('business'); }
      if (e.code === 'Digit2') { e.preventDefault(); setContext('personal'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const closeModal = useCallback(() => setModal(null), []);
  const openNew = () => setModal({ task: null });

  const handleSave = (fields) => {
    if (modal.task) updateTask(modal.task.id, fields);
    else addTask(fields);
    setModal(null);
  };

  return (
    <div className="page">
      {/* decorations */}
      <div className="deco" aria-hidden>
        <span className="star star-1">★</span>
        <span className="star star-2">★</span>
        <span className="dot d1" /><span className="dot d2" /><span className="dot d3" />
        <span className="dot d4" /><span className="dot d5" />
        <div className="shooting-star">
          <span className="rainbow" />
          <span className="star-face">★</span>
        </div>
        <div className="washi-hearts" />
      </div>

      <header className="header">
        <div className="title-wrap">
          <span className="sparks sparks-r" aria-hidden />
          <h1 className="title">המשימות שלי</h1>
          <span className="hearts" aria-hidden>♡♡</span>
        </div>

        <ContextSwitcher active={ctx} counts={counts} onChange={setContext} />

        <div className="brand-wrap">
          <div className="brand">TaskBoard</div>
          <div className="sticky" aria-hidden>
            <span className="sticky-tape" />
            אפשר<br />הכל!
            <span className="smiley">☺</span>
          </div>
        </div>
      </header>

      <FilterBar filters={filters} onChange={(patch) => updateFilters(ctx, patch)} />

      <section className="list-section">
        <div className="list-head">
          <h2 className="list-title">רשימת המשימות</h2>
          <button className="btn btn-primary btn-new" onClick={openNew}>
            <PlusIcon />
            משימה חדשה
          </button>
        </div>

        {visible.length ? (
          <TaskList
            tasks={visible}
            onOpen={(task) => setModal({ task })}
            onStatusChange={(id, status) => updateTask(id, { status })}
            onDelete={deleteTask}
          />
        ) : (
          <EmptyState
            filtered={ctxTotal > 0 && isFiltered(filters)}
            onCreate={openNew}
            onClear={() => resetFilters(ctx)}
          />
        )}
      </section>

      <footer className="footer">
        <div className="footer-tape">♡ תכנון טוב = יום טוב!</div>
      </footer>

      {modal && (
        <TaskModal
          task={modal.task}
          defaultContext={ctx}
          onSave={handleSave}
          onDelete={(id) => { deleteTask(id); setModal(null); }}
          onClose={closeModal}
        />
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
