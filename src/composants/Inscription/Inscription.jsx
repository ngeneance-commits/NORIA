'use client'

import styles from "./Inscription.module.css"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"


export default function Inscription(){
    const [pseudonyme, setPseudonyme] = useState("");
    const [motDePasse, setMotDePasse]= useState("");
    const[confirmation, setConfirmation] = useState("");
    const [accepte, setAccepte] = useState(false);
    const [erreur, setErreur] = useState("");
    const [succes, setSucces] = useState("");
    const [chargement, setChargement] = useState(false);
    const router = useRouter();


    const Envoyer = async (e) =>{
        e.preventDefault()
        setErreur("")
        setChargement(true)

        try {
            const res = await fetch("/api/inscription",{
                method: "POST",
                headers: {"Content-Type" : "application/json"},
                body: JSON.stringify({ pseudonyme, motDePasse, confirmation, accepte})
            })

            const data = await res.json()

            if(res.ok){
                setSucces("compte cree ! Redirection vers la connexion...")
                setTimeout(() => {
                    router.push("/visiteurs/connexion")
                },1500)
                
            }else{
                setErreur(data.erreur || "Une erreur s'est produite veuillez reessayer")
            }

            console.log("data", data)

        } catch (error) {
            setErreur("impossible de joindre le serveur")
        }finally{
            setChargement(false)
        }        
    }
    

    return(<>

        <div className="container-fluid p-5">
            <h3 style={{ color:"#bb1e55",fontWeight:"bold"}}>
                Créer mon compte
            </h3>

           {succes && (
                <div className="alert alert-success">{succes}</div>
            )}

            <div className={`${styles.creerCompte}`}>

                <form className={`${styles.formCompte}`} onSubmit={Envoyer} >

                    <div className={`${styles.left}`} >
                        <div className=" ">
                            <label htmlFor="pseudonyme">Pseudonyme</label><br/>
                            <input 
                                type="text" 
                                className={`${styles.inputCompte}`} 
                                name="pseudonyme" 
                                id="pseudonyme" 
                                placeholder="Ex:ance237"
                                value={pseudonyme}
                                onChange={(e)=> setPseudonyme(e.target.value)}
                            />
                        </div>

                        <div className=" ">
                            <label htmlFor="motDePasse">Mot de passe</label><br/>
                            <input 
                                type="password" 
                                className={`${styles.inputCompte}`} 
                                name="motDePasse" 
                                id="motDePasse"
                                value={motDePasse}
                                onChange={(e)=> setMotDePasse(e.target.value)} 
                            />
                        </div>

                        <div className=" ">
                            <label htmlFor="confirmation"> confirmer le mot de passe</label><br/>
                            <input 
                                type="password" 
                                className={`${styles.inputCompte}`} 
                                name="confirmation" 
                                id="confirmation"
                                value={confirmation}
                                onChange={(e)=>setConfirmation(e.target.value)}
                            />
                        </div>

                        <input 
                            type="checkbox" 
                            name="accepte" 
                            id="accepte" 
                            className="me-3" 
                            checked={accepte}
                            onChange={(e)=> setAccepte(e.target.checked)}
                        />
                        <label htmlFor="accepte">j'ai au moins 18 ans et j'accepte la charte</label><br />

                        {erreur &&  (
                            <div className="alert alert-danger">{erreur}</div>
                        )}

                        <button 
                        disabled={chargement}
                            type="submit"
                            className={`${styles.btnCompte}`}
                            
                        >
                            {chargement ? "Envoi..." : "Créer mon compte"}   
                        </button>

                        <Link href="visiteurs/connexion" className={`${styles.lien}`}>
                            J'ai déjà un compte
                        </Link>
                    </div>
                </form>

                <div className={`${styles.right}`}>
                    <div className={`${styles.rightPsy}`}>
                        <h5 style={{ color:"#8F2F50",fontWeight:"bold"}}>
                            Vous êtes psychologue?
                        </h5>
                        <p>Rejoignez Noria pour accompagner les membres. Votre dossier est vérifié avant activation</p>
                        <Link href="/visiteurs/inscriptionPsy">
                            <button className={`${styles.btnPsy}`}>S'inscrire comme psychologue</button>
                        </Link>
                        
                    </div>
                    <div className={`${styles.rightCode}`}>
                        <h5 style={{ color:"#8F2F50",fontWeight:"bold"}}>
                            Votre anonymat
                        </h5>
                        <p>Aucun nom réel ni téléphone demandé. Un code de récupération vous sera affiché une seule fois</p>
                        <Link href="/" className={`${styles.lien}`}>Voir le code de recuperation</Link>

                    </div>
                </div>  

            </div>
        </div>
    </>)
}