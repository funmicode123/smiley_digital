import Image from 'next/image';
import Link from 'next/link';
import styles from './WorkCard.module.css';

interface WorkCardProps {
    title: string;
    category: string;
    imageUrl: string;
    href?: string;
}

const WorkCard: React.FC<WorkCardProps> = ({ title, category, imageUrl, href }) => {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                {/* Placeholder if no image provided, though likely we'll use one */}
                <div className={styles.imageOverlay}></div>
                {/* Using a standard aspect ratio container */}
                <div style={{ position: 'relative', width: '100%', height: '250px' }}>
                    {imageUrl ? (
                        <Image src={imageUrl} alt={title} fill style={{ objectFit: 'cover' }} className={styles.image} />
                    ) : (
                        <div className={styles.placeholder} />
                    )}
                </div>
            </div>
            <div className={styles.content}>
                <span className={styles.category}>{category}</span>
                <h3 className={styles.title}>{title}</h3>
                {href && (
                    <Link href={href} className={styles.link}>View Project</Link>
                )}
            </div>
        </div>
    );
};

export default WorkCard;
