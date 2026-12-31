import { Component, type ReactNode } from 'react';
import { path, tx } from '../i18n';

interface Props {
  children: ReactNode;
}
interface State {
  error?: Error;
}

/** What a page shows instead of itself when it cannot be shown. */
export function Broken({ error }: { error: Error }) {
  return (
    <section className="wrap nf" role="alert">
      <p className="cap">{tx('Sự cố khi dựng trang', 'Something broke while rendering')}</p>
      <h1 className="d2 vi">{tx('Cuộn phim bị kẹt', 'The reel jammed')}</h1>
      <p className="lead">{tx('Trang này gặp lỗi khi hiển thị. Tải lại trang hoặc quay về trang chủ.', 'This page hit an error while rendering. Reload it or go back to the home page.')}</p>
      <p className="num muted" style={{ marginTop: '1rem' }}>
        {error.message}
      </p>
      <div className="chips" style={{ marginTop: '1.5rem', gap: '0.6rem' }}>
        <button type="button" className="btn" onClick={() => window.location.reload()}>
          {tx('Tải lại', 'Reload')}
        </button>
        <a href={path()} className="btn btn-line">
          {tx('Về trang chủ', 'Back to home')}
        </a>
      </div>
    </section>
  );
}

/** An error in one page does not blank the whole site; changing page (key) retries. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = {};

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  render() {
    const { error } = this.state;
    return error ? <Broken error={error} /> : this.props.children;
  }
}
