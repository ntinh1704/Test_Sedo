import styles from './DeviceSidebar.module.scss'

const DeviceSidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.navCard}>
        <div className={styles.navItem}><span>📁</span><span>Khu vực</span></div>
        <div className={styles.navItem}><span>🏭</span><span>Máy móc</span></div>
        <div className={`${styles.navItem} ${styles.navActive}`}><span>⚙️</span><span>Thiết bị</span></div>
      </div>
    </aside>
  )
}

export default DeviceSidebar
