import Image from '../assets/img2.svg';


function Home(){
    return(
        <>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-5 m-20">
        <div>
            <h1 className="text-[50px] font-bold p-5 capitalize">Navigating the degital landsacpe for success</h1>
            </div>
            <div>
                <img src={Image} alt="img" />
 
            </div>
       </div>

        </>
    )
} 

export default Home;