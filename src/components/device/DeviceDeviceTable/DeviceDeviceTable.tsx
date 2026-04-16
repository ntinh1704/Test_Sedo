import { FiChevronLeft, FiInfo } from 'react-icons/fi'
import styles from './DeviceDeviceTable.module.scss'

type Row = {
  name: string
  type: string
  createdAt: string
  status: 'online' | 'offline'
}

type Props = {
  rows: Row[]
}

const DeviceDeviceTable = ({ rows }: Props) => {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.statusHeader}><FiChevronLeft /></th>
            <th>Tên Thiết bị</th>
            <th>Loại Thiết bị</th>
            <th className={styles.iconCell}>Ngày tạo</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <span className={`${styles.statusDot} ${row.status === 'online' ? styles.online : styles.offline}`} />
              </td>
              <td>{row.name}</td>
              <td>
                <span className={styles.typeCell}>
                  <span className={styles.typeIcon}>⚙️</span>
                  {row.type}
                </span>
              </td>
              <td className={styles.iconCell}>{row.createdAt}</td>
              <td className={styles.iconCell}><FiInfo className={styles.infoIcon} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DeviceDeviceTable
