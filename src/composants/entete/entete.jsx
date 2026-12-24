import Image from "next/image";
import Link from "next/link";
import styles from "./entete.module.css"

export default function Entete(){

    return(<>
        {/* entete de noria  */}
        <div className={` ${styles.entete}`}>

            <div className={`${styles.enteteLeft}`}>
                
                <Image className={`${styles.logo}`}
                    src="/images/logo.png"
                    height={50}
                    width={50}
                    alt="logo"
                />
                <h4 className={`${styles.noria}`}>
                    NORIA
                </h4>
            </div>

            <nav className={`navbar ${styles.enteteRight}`}>

                <div className={`nav-links ${styles.lienEntete}`}>
                    <Link href="/">Acceuil</Link>
                    <Link href="/inscription">Inscription</Link>
                    <Link href="/connexion">Connexion</Link>
                    
                </div>

            </nav>
        </div>
    
    </>)
}