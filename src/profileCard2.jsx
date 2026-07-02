import proImg from "../src/assets/Ademosh.jpg"
import "./profileCard2.css"

 function ProfileCard() {

return(
    <div className="profileCon">
        <div className="profileImgcon">
            <div className="proImgCon">
         <img src={proImg} alt="profileImage"/>
            </div>
        
        </div>

        <div className="profileInfo">
            <h3>Name: Moshood Adewale</h3>
            <h3>Age:31</h3>
            <h3>Address:80,Mosafejo Rd </h3>
            <h3>Occupation:Agba Coder</h3>
        </div>
    </div>
)

}
export default ProfileCard