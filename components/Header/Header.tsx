"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import css from "./Header.module.css";

type Lang = "ua" | "fr";

export default function Header() {
  const [lang, setLang] = useState<Lang>("ua");

  // тут потом можно будет прикрутить реальный переключатель локали/рутов
  const handleChangeLang = (value: Lang) => {
    setLang(value);
    // TODO: переключение языка (роут, кука, i18n и т.д.)
  };

  return (
    <header className={css.header}>
      <div className={css.container}>
        <nav className={css.nav}>
          <Link href="/" className={css.logo}>
            <Image
              className={css.image}
              src="/img/logo.png"
              width={150}
              height={50}
              alt="BonVarènyk Logo"
            />
          </Link>

          <div className={css.navRight}>
            <ul className={css.navList}>
              <li className={css.navItem}>
                <Link href="/" className={css.navItemLink}>
                  Продукція
                </Link>
              </li>
              <li className={css.navItem}>
                <Link href="/" className={css.navItemLink}>
                  Про нас
                </Link>
              </li>
              <li className={css.navItem}>
                <Link href="/" className={css.navItemLink}>
                  Як замовити
                </Link>
              </li>
              <li className={css.navItem}>
                <Link href="/" className={css.navItemLink}>
                  Контакти
                </Link>
              </li>
            </ul>

            <div className={css.langSwitch} aria-label="Вибір мови">
              <button
                type="button"
                onClick={() => handleChangeLang("ua")}
                className={`${css.langButton} ${
                  lang === "ua" ? css.langButtonActive : ""
                }`}
              >
                UA
              </button>
              <button
                type="button"
                onClick={() => handleChangeLang("fr")}
                className={`${css.langButton} ${
                  lang === "fr" ? css.langButtonActive : ""
                }`}
              >
                FR
              </button>

              <div
                className={`${css.langThumb} ${
                  lang === "ua" ? css.langThumbLeft : css.langThumbRight
                }`}
              />
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
