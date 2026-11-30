import type { Metadata } from "next";
import { ORDER_URL } from "@/config/site";
import { deliverySteps } from "@/data/demoContent";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Livraison",
  description:
    "Commandez en livraison chez Comptoir d’Auguste — cuisine maison, livrée jusqu’à vous.",
};

export default function LivraisonPage() {
  return (
    <>
      <PageHero
        title="Livraison"
        text="La livraison est de retour : Auguste vient jusqu’à vous, avec la même cuisine maison."
      />

      <div className={`container section ${styles.page}`}>
        <div className={styles.main}>
          <div className={styles.videoBlock}>
            <h2 className={styles.videoTitle}>Le concept, en images</h2>
            <p className={styles.videoLead}>
              Une courte présentation de notre livraison — du comptoir jusqu’à
              votre porte.
            </p>
            <div className={styles.videoFrame}>
              <video
                className={styles.video}
                controls
                playsInline
                preload="metadata"
                aria-label="Présentation de la livraison Comptoir d’Auguste"
              >
                <source
                  src="/brand/video/livraison-reel.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </div>

          <ol className={styles.steps}>
            {deliverySteps.map((step) => (
              <li key={step.step}>
                <span>{step.step}</span>
                <div>
                  <h2>{step.title}</h2>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className={styles.info}>
          <h2>Informations</h2>
          <ul>
            <li>
              <strong>Modes</strong>
              <span>Livraison directe Auguste</span>
            </li>
            <li>
              <strong>Zones</strong>
              <span>Selon votre adresse à la commande</span>
            </li>
            <li>
              <strong>Horaires</strong>
              <span>Selon nos créneaux d’ouverture</span>
            </li>
            <li>
              <strong>Frais de livraison</strong>
              <span>Indiqués à la commande</span>
            </li>
          </ul>
          <p className={styles.note}>
            Commandez en ligne : on prépare, on livre — la même carte, faite
            maison.
          </p>
          <div className={styles.actions}>
            <Button href={ORDER_URL} size="lg">
              Voir la carte et commander
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}
