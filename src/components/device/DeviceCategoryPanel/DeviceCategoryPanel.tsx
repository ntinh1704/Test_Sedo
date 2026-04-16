import { FiSearch } from 'react-icons/fi'
import styles from './DeviceCategoryPanel.module.scss'

type Category = {
  icon: string
  label: string
}

type Props = {
  categories: Category[]
}

const DeviceCategoryPanel = ({ categories }: Props) => {
  return (
    <div className={styles.leftPanel}>
      <div className={styles.searchBox}>
        <input placeholder="Search" />
        <FiSearch />
      </div>

      <div className={styles.categoryList}>
        {categories.map((item) => (
          <button key={item.label} className={styles.categoryItem} type="button">
            <span className={styles.categoryIcon}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default DeviceCategoryPanel
