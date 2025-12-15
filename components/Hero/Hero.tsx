import Link from "next/link";
import css from "./Hero.module.css";
import Image from "next/image";

export default function Hero() {
  return (
    <section className={css.hero}>
      <div className={css.overlay} />

      <div className={css.inner}>
        <div className={css.container}>
          <div className={css.content}>
            <Image
              className={css.image}
              src="/img/logo_text_big.png"
              width={450}
              height={250}
              alt="BonVarènyk Logo"
            />
            <p className={css.subtitle}>Справжні українські напівфабрикати</p>
            <p className={css.subtitle}>Вироблено у Франції</p>
    
          </div>
        </div>
      </div>
    </section>
  );
}
