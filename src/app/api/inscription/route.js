import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(request){
    try {
        const data = await request.json();

        const pseudonyme = data.pseudonyme.trim();
        const motDePasse = data.motDePasse;
        const confirmation = data.confirmation;
        const accepte = data.accepte;

        if (pseudonyme.length < 3 || pseudonyme.length > 30) {
            return NextResponse.json(
                {erreur: "Le pseudonyme doit contenir au moins 3 à 30 caractères"},
                {status: 400 }
            );
        }

        if (motDePasse.length < 8) {
            return NextResponse.json(
                {erreur:"le mot de passe doit contenir au moins 8 caractères"},
                {status:400}
            );
        }

        if (motDePasse !== confirmation) {
            return NextResponse.json(
                {erreur: "le mot de passe doit être identique"},
                {status:400}
            );
        }

        if (accepte !== true) {
            return NextResponse.json(
                {erreur: "veuillez accepter la charte pour continuer"},
                {status:400}
            );
        }

        const hacher = await bcrypt.hash(motDePasse, 10)
        await prisma.utilisateur.create(
            {
                data: {
                    pseudonyme: pseudonyme,
                    mot_de_passe_hache: hacher
                }
                
            }
        )
        return NextResponse.json(
            {message:"compte crée ! Redirection vers la connexion..."},
            {status: 201}
        )
        
    } catch (error) { 
        if (error.code === "P2002") {
            return NextResponse.json(
                {erreur: "le pseudonyme existe deja"},
                {status: 409}
            )
        }else{
            console.log(error)
            return NextResponse.json(
                {erreur: "erreur serveur"},
                {status:500}
            )
        }
        
    }   
}


