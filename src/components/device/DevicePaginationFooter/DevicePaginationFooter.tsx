import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import styles from './DevicePaginationFooter.module.scss'

type DevicePaginationFooterProps = {
  totalItems: number
  currentPage: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

const getVisiblePages = (currentPage: number, totalPages: number) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages: Array<number | 'ellipsis'> = [1]
  const startPage = Math.max(2, currentPage - 1)
  const endPage = Math.min(totalPages - 1, currentPage + 1)

  if (startPage > 2) pages.push('ellipsis')
  for (let page = startPage; page <= endPage; page += 1) pages.push(page)
  if (endPage < totalPages - 1) pages.push('ellipsis')
  pages.push(totalPages)

  return pages
}

const DevicePaginationFooter = ({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: DevicePaginationFooterProps) => {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const safeCurrentPage = Math.min(Math.max(currentPage, 1), totalPages)
  const pages = getVisiblePages(safeCurrentPage, totalPages)

  const handlePrev = () => {
    if (safeCurrentPage > 1) onPageChange(safeCurrentPage - 1)
  }

  const handleNext = () => {
    if (safeCurrentPage < totalPages) onPageChange(safeCurrentPage + 1)
  }

  return (
    <div className={styles.footer}>
      <div className={styles.total}>Tổng cộng: {totalItems}</div>
      <div className={styles.pagination}>
        <button type="button" className={styles.pageArrow} disabled={safeCurrentPage === 1} onClick={handlePrev} aria-label="Trang trước">
          <FiChevronLeft />
        </button>

        {pages.map((page, index) =>
          page === 'ellipsis' ? (
            <span key={`ellipsis-${index}`} className={styles.ellipsis}>
              ...
            </span>
          ) : (
            <button
              key={page}
              type="button"
              className={`${styles.pageNumber} ${page === safeCurrentPage ? styles.active : ''}`}
              aria-current={page === safeCurrentPage ? 'page' : undefined}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          className={styles.pageArrow}
          disabled={safeCurrentPage === totalPages}
          onClick={handleNext}
          aria-label="Trang sau"
        >
          <FiChevronRight />
        </button>

        <select
          className={styles.pageSizeSelect}
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          aria-label="Chọn số bản ghi mỗi trang"
        >
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
          <option value={50}>50 / page</option>
        </select>
      </div>
    </div>
  )
}

export default DevicePaginationFooter
