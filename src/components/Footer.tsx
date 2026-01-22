import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.mainContent}>
                    <div className={styles.brand}>
                        <h3>Smiley Digital</h3>
                        <p>Helping local businesses get more customers online.</p>
                    </div>
                    <div className={styles.links}>
                        <h4>Menu</h4>
                        <ul>
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/services">Services</Link></li>
                            <li><Link href="/work">Our Work</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>
                    <div className={styles.contact}>
                        <h4>Contact</h4>
                        <p>WhatsApp: +123 456 7890</p>
                        <p>Email: hello@smileydigital.com</p>
                    </div>
                </div>
                <div className={styles.copyright}>
                    <p>&copy; {new Date().getFullYear()} Smiley Digital. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
