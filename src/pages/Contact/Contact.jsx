import Navbar from "../../components/Navbar/Navbar";
import './Contact.css'

export default function Contact() {
  return (
    <>
        <Navbar />
        <h1 className="header">Contact</h1>
        <p>Írjon nekünk</p>
        <form action="">
          <textarea name="" id=""></textarea><br />
          <button className="btn btn-primary" type="submit">Beküldés</button>
        </form>
    </>
  )
}
