import styles from './DevicePageDesktop.module.scss'
import DeviceTopbar from '../../../../components/device/DeviceTopbar/DeviceTopbar'
import DeviceSidebar from '../../../../components/device/DeviceSidebar/DeviceSidebar'
import DeviceCategoryPanel from '../../../../components/device/DeviceCategoryPanel/DeviceCategoryPanel'
import DeviceDeviceTable from '../../../../components/device/DeviceDeviceTable/DeviceDeviceTable'
import DevicePaginationFooter from '../../../../components/device/DevicePaginationFooter/DevicePaginationFooter'
import { FiSearch } from 'react-icons/fi'

const categories = [
  { icon: '🌐', label: 'default' },
  { icon: '🏭', label: 'EP485EWG' },
  { icon: '🛰️', label: 'OCR gateway' },
  { icon: '⚡', label: 'Electric Energy' },
  { icon: '🌡️', label: 'Level' },
  { icon: '🌡️', label: 'Temperature' },
  { icon: '⚙️', label: 'Counter' },
  { icon: '⛽', label: 'Gas' },
  { icon: '🏭', label: 'OEE Gateway' },
]

const rows: Array<{ name: string; type: string; createdAt: string; status: 'online' | 'offline' }> = [
  { name: 'COUNTER-PAPER_CUTTING-7', type: 'Counter', createdAt: '25/11/2025 11:58:52', status: 'online' },
  { name: 'COUNTER-PAPER_CUTTING-1', type: 'Counter', createdAt: '25/11/2025 11:59:08', status: 'offline' },
  { name: 'COUNTER-PAPER_CUTTING-10', type: 'Counter', createdAt: '25/11/2025 11:59:16', status: 'offline' },
  { name: 'COUNTER-PAPER_CUTTING-11', type: 'Counter', createdAt: '25/11/2025 11:59:24', status: 'offline' },
  { name: 'COUNTER-PAPER_CUTTING-12', type: 'Counter', createdAt: '25/11/2025 11:59:36', status: 'online' },
  { name: 'COUNTER-PAPER_CUTTING-13', type: 'Counter', createdAt: '25/11/2025 11:59:44', status: 'online' },
  { name: 'COUNTER-PAPER_CUTTING-6', type: 'Counter', createdAt: '25/11/2025 12:06:53', status: 'online' },
  { name: 'COUNTER-PAPER_CUTTING-14', type: 'Counter', createdAt: '25/11/2025 12:07:58', status: 'online' },

]

const DevicePageDesktop = () => (
  <div className={styles.page}>
    <DeviceTopbar />
    <div className={styles.body}>
      <DeviceSidebar />
      <main className={styles.content}>
        <section className={styles.mainCard}>
          <div className={styles.cardHeader}>
            <div className={styles.pageTitle}>
              <span className={styles.pageTitleIcon}>⚙️</span>
              <h1>Thiết bị</h1>
            </div>
          </div>
          <div className={styles.workspace}>
            <DeviceCategoryPanel categories={categories} />
            <div className={styles.tablePanel}>
              <div className={styles.headerFilter}>
                <button className={styles.createButton} type="button">Tạo</button>
                <div className={styles.tableSearch}>
                  <input placeholder="Search" />  
                    <FiSearch />
                </div>
              </div>
              <DeviceDeviceTable rows={rows} />
              <DevicePaginationFooter totalItems={rows.length} currentPage={1} pageSize={10} onPageChange={() => {}} onPageSizeChange={() => {}} />
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
)

export default DevicePageDesktop
