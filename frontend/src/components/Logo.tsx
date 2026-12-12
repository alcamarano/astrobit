import icon from '../assets/logo-icon.svg'
import styles from '../styles/Logo.module.css'

function Logo() {
    return(
        <div className={styles.logo}>
            <img src={icon} alt="" className={styles.icon} />
            <span className={styles.name}>Astro<span className={styles.bit}>Bit</span></span>
        </div>
    )
}

export default Logo