import { Link } from 'react-router';
import { usePageMeta } from '../components/ui';
import { href } from '../content';
import { getLocale, tx } from '../i18n';
import { notFoundMeta } from '../seo/meta';

export function NotFound() {
  usePageMeta(notFoundMeta(getLocale()));
  return (
    <section className="wrap nf">
      <p className="cap">{tx('Lỗi 404 · không có cảnh này', 'Error 404 · no such scene')}</p>
      <h1 className="d1 vi">{tx('Hết phim', 'The End')}</h1>
      <p className="lead">
        {tx(
          'Đường dẫn này không trỏ tới trang nào trên Scene. Có thể trang đã đổi tên, hoặc bạn gõ nhầm một chữ.',
          'This address does not lead to any page on Scene. The page may have been renamed, or a letter mistyped.',
        )}
      </p>
      <div className="chips" style={{ marginTop: '1.75rem', gap: '0.6rem' }}>
        <Link to={href.home()} className="btn">
          {tx('Về trang chủ', 'Back to home')}
        </Link>
        <Link to={href.techniques()} className="btn btn-line arrow">
          {tx('Tất cả kỹ thuật', 'All techniques')}
        </Link>
      </div>
    </section>
  );
}
