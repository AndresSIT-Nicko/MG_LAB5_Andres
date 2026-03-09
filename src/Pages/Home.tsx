import pic1 from "../assets/pic1.jpeg";
import pic2 from "../assets/pic2.jpg";
import pic3 from "../assets/pic3.jpg";
import pic4 from "../assets/pic4.jpg";

function Home() {
    return  (
    <div>
        <h2>WELCOME TO MT. ULAP</h2>
    <div className="gallery">  
        <img src={pic1} />
        <img src={pic2} />
        <img src={pic3} />
        <img src={pic4} />
    </div> 
    </div>
    )
}
    export default Home;