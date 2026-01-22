import Button from './Button';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <h1 className={styles.headline}>
                        Websites that help local businesses <span className={styles.highlight}>get more customers</span>
                    </h1>
                    <p className={styles.subheadline}>
                        We design fast, mobile-friendly websites that turn visitors into calls and WhatsApp messages for your business.
                    </p>
                    <div className={styles.ctas}>
                        <Button href="https://wa.me/1234567890" variant="primary">
                            Get a Free Consultation
                        </Button>
                        <Button href="/work" variant="outline">
                            View Our Work
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
