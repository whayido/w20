import styles from "./_hero.module.scss";
import React from "react";
export default function Hero() {
  return (
    <section className={styles.content}>
      <h1 className={styles.logo}>Whayido &gt;</h1>
      <p className={styles.desc}>web-design | frontend-developer</p>
      <a
        href="https://t.me/whayido"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.button}
      >
        заказать проект
      </a>
      <>
        <input type="checkbox" className={styles.input} />
        <input
          type="text"
          placeholder="letter words"
          className={styles.input}
        />
      </>
      <div className={styles.cont}>
        Здравствуйте, дорогие.
Добрый день, уважаемая комиссия. 
Снова рад вас видеть. Надеюсь, у вас все хорошо.
Меня зовут Павлов Даниил = я студент группы ИЭ-21.
Сегодня у нас четверг, без 6-ти дней 12-ый месяц 2023 года, а точнее 25-ое числа ноября месяца.
Всё это означает, что сегодня я представляю к вашему вниманию
      </div>
      {/*    <React.Fragment key={index}></React.Fragment> */}
    </section>
  );
}
