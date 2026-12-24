import Image from "next/image"
import Link from "next/link"
import Entete from "@/composants/entete/entete"

export default function home(){
  return(
  <>
   
   <Entete/>
   {/* corps de l'acceuil */}
   <div className="container-fluid p-5">
      <h3 style={{ color:"#bb1e55",fontWeight:"bold"}}>
        Bienvenue sur Noria
      </h3>

      <div className="bienvenu">

        <div className="bienvenu-left w-50">

          <h1 style={{ color:"#8F2F50",fontWeight:"bold"}}>
            Exprimmez-vous sans être jugé.
          </h1>
          <p>
            Un espace anonyme pour parler, recevoir du soutien et en apporter aux autres, avec l'appui de psychologues vérifiés
          </p>
          <div className="btn btn-creeCompte">
            Créer mon compte
          </div>
          <div className="btn btn-seConnecter ">
            Se connecter
          </div >
          <p className=" mt-4">réservé aux 18 ans et plus</p>
        </div>

        <div className="bienvenu-right ">
          <Image className=" rounded-5 me-5"
            src="/images/logo.png"
            alt="logo"
            width={250}
            height={250}
          />
        </div>
        
      </div>
   </div>
  
    
  </>
  
  )
}
