import { FiBell, FiUser } from 'react-icons/fi'
import logo_Sedo from '../../../assets/images/logo_Sedo.png' 
import styles from './DeviceTopbar.module.scss'

const DeviceTopbar = () => {
  return (
    <header className={styles.topbar}>
      <div className={styles.logoWrap}>
          <img src={logo_Sedo} className={styles.logoImage} alt="Logo Sedo Vinako" />
      </div>
      <div className={styles.topbarActions}>
        <button className={styles.iconButton} type="button" aria-label="Thông báo"><FiBell /></button>
        <button className={styles.userButton} type="button" aria-label="Người dùng"><FiUser /></button>
      </div>
    </header>
  )
}

export default DeviceTopbar
