"use client";

import { useState } from 'react';
import Link from 'next/link';
import Button from './Button';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Smiley Digital
                </Link>

                {/* Mobile Menu Button */}
                <button className={styles.menuButton} onClick={toggleMenu} aria-label="Toggle menu">
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                    <span className={styles.bar}></span>
                </button>

                <div className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
                    <Link href="/" className={styles.link} onClick={() => setIsOpen(false)}>Home</Link>
                    <Link href="/services" className={styles.link} onClick={() => setIsOpen(false)}>Services</Link>
                    <Link href="/work" className={styles.link} onClick={() => setIsOpen(false)}>Our Work</Link>
                    <Link href="/about" className={styles.link} onClick={() => setIsOpen(false)}>About</Link>
                    <div className={styles.ctaWrapper}>
                        <Button href="/contact" variant="primary" onClick={() => setIsOpen(false)}>
                            Get in Touch
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
