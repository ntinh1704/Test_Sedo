import styles from './DevicePageMobile.module.scss'
import { FiBell, FiChevronRight, FiSearch, FiUser } from 'react-icons/fi'

const categories = ['default', 'EP485EWG', 'OCR gateway', 'Electric Energy', 'Level', 'Temperature', 'Counter', 'Gas']

const rows = [
  { name: 'COUNTER-PAPER_CUTTING-7', type: 'Counter', createdAt: '25/11/2025 11:58:52', status: 'online' },
  { name: 'COUNTER-PAPER_CUTTING-1', type: 'Counter', createdAt: '25/11/2025 11:59:08', status: 'offline' },
  { name: 'COUNTER-PAPER_CUTTING-10', type: 'Counter', createdAt: '25/11/2025 11:59:16', status: 'offline' },
  { name: 'COUNTER-PAPER_CUTTING-12', type: 'Counter', createdAt: '25/11/2025 11:59:36', status: 'online' },
]

const DevicePageMobile = () => {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <div className={styles.brandMark}><span /></div>
          <div className={styles.brandText}>
            <strong>SEDO</strong>
            <span>VINAKO</span>
          </div>
        </div>

        <div className={styles.topbarActions}>
          <button className={styles.iconButton} type="button" aria-label="Thông báo"><FiBell /></button>
          <button className={styles.userButton} type="button" aria-label="Người dùng"><FiUser /></button>
        </div>
      </header>

      <main className={styles.content}>
        <section className={styles.pageHeader}>
          <div className={styles.pageTitle}>
            <span className={styles.pageTitleIcon}>⚙️</span>
            <h1>Thiết bị</h1>
          </div>
        </section>

        <section className={styles.searchBox}>
          <input placeholder="Search" />
          <FiSearch />
        </section>

        <section className={styles.categoryStrip}>
          {categories.map((item) => (
            <button key={item} type="button" className={styles.categoryChip}>{item}</button>
          ))}
        </section>

        <section className={styles.summaryGrid}>
          <div className={styles.summaryCard}><strong>104</strong><span>Tổng cộng</span></div>
          <div className={styles.summaryCard}><strong>10</strong><span>/ page</span></div>
        </section>

        <section className={styles.listHead}>
          <span>Danh sách thiết bị</span>
          <button type="button" className={styles.createButton}>Tạo</button>
        </section>

        <section className={styles.cardList}>
          {rows.map((row) => (
            <article key={row.name} className={styles.deviceCard}>
              <div className={styles.deviceCardTop}>
                <div className={`${styles.statusDot} ${row.status === 'online' ? styles.online : styles.offline}`} />
                <div className={styles.deviceMeta}>
                  <h3>{row.name}</h3>
                  <p>{row.type}</p>
                </div>
                <FiChevronRight className={styles.chevron} />
              </div>

              <div className={styles.deviceInfo}>
                <span>Ngày tạo</span>
                <strong>{row.createdAt}</strong>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}

export default DevicePageMobile
