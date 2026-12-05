import { tx } from '../i18n';

/** Placeholder while the full article is loading. */
export function DocSkeleton({ error }: { error?: Error }) {
  return (
    <div className="wrap doc">
      {error ? (
        <p className="empty" role="alert">
          {tx(`Không tải được bài viết (${error.message}). Kiểm tra kết nối rồi tải lại trang.`, `Could not load the article (${error.message}). Check your connection and reload.`)}
        </p>
      ) : (
        <div className="skel" role="status" aria-busy="true" aria-label={tx('Đang tải bài viết', 'Loading article')}>
          <i style={{ width: '40%', height: '1.8rem', marginTop: '2rem' }} />
          <i />
          <i />
          <i style={{ width: '82%' }} />
          <i style={{ width: '40%', height: '1.8rem', marginTop: '2.5rem' }} />
          <i />
          <i style={{ width: '64%' }} />
        </div>
      )}
    </div>
  );
}
