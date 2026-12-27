export default function EmptyState({ filtered, onCreate, onClear }) {
  return (
    <div className="empty">
      <div className="empty-star" aria-hidden>★</div>
      {filtered ? (
        <>
          <p>לא נמצאו משימות שמתאימות לסינון</p>
          <button className="btn btn-ghost" onClick={onClear}>ניקוי סינון</button>
        </>
      ) : (
        <>
          <p>אין עדיין משימות כאן. זה הזמן להתחיל!</p>
          <button className="btn btn-primary" onClick={onCreate}>+ משימה ראשונה</button>
        </>
      )}
    </div>
  );
}
