import styles from './TuringInfo.module.css'
import turingHeadshot from 'src/assets/Alan-Turing-Headshot.webp'


export default function TuringInfo() {
  return (
    <div className={styles.overall}>
      <div className={styles.headshot}>
        <h2>Alan Mathison Turing</h2>
        <img src={turingHeadshot} alt="A headshot of Alan Turing" />
      </div>
      <div className={styles.writing}>
        <p>"Alan Mathison Turing (23 June 1912 – 7 June 1954) was an English mathematician and logician widely regarded as the father of theoretical computer science. He formalised the concepts of algorithm and computation with the Turing machine, a model of a general-purpose computer, and his contributions to cryptanalysis helped the Allies of World War II decipher messages encrypted by the German Enigma machine. He also contributed the Turing test to philosophy of artificial intelligence and the Turing pattern concept to mathematical and theoretical biology."</p>
        <p>Despite Turing's contributions not only to science, but to the allies victory in World War II, in 1952 Alan Turing was prosecuted by the British Government for having a sexual relationship with another man. He was able to escape jail on probation, conditional on his adherence to chemical castration. His death, by cyanide in 1954, was ruled a suicide.</p>
        <p>It is a travesty that the work of such a brilliant mind was cut short and went unrecognized in his lifetime.</p>
        <p>This Wikipedia article on <a href="https://en.wikipedia.org/wiki/Alan_Turing" target="_blank">Alan Turing</a> is where the biographical information comes from, and is rated as a <a href="https://en.wikipedia.org/wiki/Wikipedia:Good_articles" target="_blank">good</a> article. Anything beyond the historical are the opinions of the developer.</p>
      </div>
    </div>
  );
}
