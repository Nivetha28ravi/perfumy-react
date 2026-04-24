

import one from "../assets/images/one.avif"
import two from "../assets/images/two.avif"
import three from "../assets/images/three.avif"


function Products(){
    return(
        <div className="products">
            <div className="box">
               <img src={one} alt="one"></img>
               <p>Fogg Sandal Extreme, Eau De Parfum, Long-Lasting Perfume,100ml</p>
            </div>

            <div className="box">
             <img src={two} alt="two"></img>
               <p>Fogg Wood Extreme, Eau De Parfum, Long-Lasting Perfume,100ml</p>
            </div>

            <div className="box">
             <img src={three} alt="three"></img>
               <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long-Lasting Perfume</p>
            </div>
        </div>
    )
}

export default Products