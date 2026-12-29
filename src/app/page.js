import Image from "next/image"
import Link from "next/link"
import Entete  from "@/Composants/Entete/Entete"

export default function home(){
  return(
  <>
   
   <Entete/>
   {/* premiere section bienvennue */}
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

          <Link  href="/visiteurs/inscription" style={ {textDecoration:"none", color:"#FFFFFF"}}>
            <button className="btn btn-creeCompte">
              Créer mon compte
            </button>
          </Link> 
          
          <Link  href="/visiteurs/connexion" style={ {textDecoration:"none", color:"#D75C79"}}>
            <button className="btn btn-seConnecter">
              Se connecter
            </button >
          </Link> 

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

      {/* deuxieme section fonctionnement */}

      <h4 className="text-center" style={{ color:"#8F2F50",fontWeight:"bold", paddingBottom:"5px"}}>Comment ça marche</h4>
      <div className="fonctionnement">

        <div className="card ">
          <div className="fonct">1</div>
          <h6 style={{ color:"#8F2F50",fontWeight:"bold", marginTop:"20px"}}>Créez un pseudonyme</h6>
          <p>Sans nom réel ni numéro de téléphone</p>
        </div>

        <div className="card">
          <div className="fonct">2</div>
          <h6 style={{ color:"#8F2F50",fontWeight:"bold", marginTop:"20px"}}>Partagez</h6>
          <p>Publiez un message ou écrivez dans votre journal privé</p>
        </div>

        <div className=" card">
          <div className="fonct">3</div>
          <h6 style={{ color:"#8F2F50",fontWeight:"bold", marginTop:"20px"}}>Soyez accompagné</h6>
          <p>Recevez des conseils ou demandez un psychologue</p>
        </div>
        
      </div>

      <h4 className="text-center" style={{ color:"#8F2F50",fontWeight:"bold"}}>Ce que vous trouverez</h4>
      <div className="avantage d-flex gap-3">

        <div className="fonct1 card ">
          <div>1</div>
          <h6 style={{ color:"#8F2F50",fontWeight:"bold"}}>Fil d'entraide</h6>
          <p>Des échanges classés par thème.</p>

        </div>

        <div className="fonct2 card">
          <div>2</div>
          <h6 style={{ color:"#8F2F50",fontWeight:"bold"}}>Journal intime</h6>
          <p>Privé et Chiffré.</p>

        </div>

        <div className="fonct3 card">
          <div>3</div>
          <h6 style={{ color:"#8F2F50",fontWeight:"bold"}}>Demande d'aide</h6>
          <p>Un échange confidentiel.</p>

        </div>

        <div className="fonct3 card">
          <div>3</div>
          <h6 style={{ color:"#8F2F50",fontWeight:"bold"}}>Signalement</h6>
          <p>Une modération contre les abus.</p>

        </div>
      </div>

      <div className="candi-psy">

        <div className="left">
          <h6 style={{ color:"white",fontWeight:"bold"}}>Vous êtes psychologue ?</h6>
          <p>Accompagnez des personnes qui ont besoin.</p>
        </div>

        <div className="right ">
          <Link href="/visiteurs/inscriptionPsy">
            <button className="btn psy-boutton">deposer ma candidature</button>
          </Link>
          
        </div>
        
      </div>
      <p className="text-center">noria n'est pas un service d'urgence, en cas de danger immédiat, contactez les secours ou un proche.</p>
   </div>
  
    
  </>
  
  )
}
