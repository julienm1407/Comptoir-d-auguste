import type { Metadata } from "next";
import { ORDER_URL } from "@/config/site";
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
        text="Auguste vient jusqu’à vous"
      />

      <div className={`container section ${styles.page}`}>
        <div className={styles.main}>
          <div className={styles.videoBlock}>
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
              <span>Six-Fours-les-Plages & La Seyne-sur-Mer</span>
            </li>
            <li>
              <strong>Horaires</strong>
              <span>Lun–Ven 11h–14h / 18h30–20h30</span>
            </li>
            <li>
              <strong>Frais de livraison</strong>
              <span>1,99&nbsp;€</span>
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
