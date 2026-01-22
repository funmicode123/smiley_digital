import Link from 'next/link';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
    title: string;
    description: string;
    price?: string;
    features?: string[];
    href: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, price, features, href }) => {
    return (
        <div className={styles.card}>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            {price && <p className={styles.price}>{price}</p>}
            {features && (
                <ul className={styles.features}>
                    {features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                    ))}
                </ul>
            )}
            <Link href={href} className={styles.link}>
                Learn more &rarr;
            </Link>
        </div>
    );
};

export default ServiceCard;
