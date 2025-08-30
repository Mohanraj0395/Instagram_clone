import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Suggestions() {
  const [profile,setProfile]=useState(null);
  const[Suggestions,setSuggestions]=useState([]);

  useEffect(()=>{
    fetch('http://localhost:5000/profile')
    .then(res=>res.json())
    .then(data => setProfile(data))
    .catch(err=> console.log(err))

     fetch('http://localhost:5000/suggestions')
    .then(res=>res.json())
    .then(data => setSuggestions(data))
    .catch(err=> console.log(err))


  },[] )

  const HandleFollow = async (id, username)=>{
    axios.post('http://localhost:5000/followers',{"id":id, "username":username})
    .then(alert('followed'))
    .catch(err=> console.log(err))

  }


  return (
    <div>

      <div className='suggestions w-75 m-4'> {profile ?
       <div className='d-flex'>
            <img className='dp rounded-circle' src={profile.profilePic} alt='profile pic'/>
            <h5>{profile.username}</h5>
            <small className='ms-auto text-primary'>Switch</small>
          </div>
          :<p>Loading</p>}
      
      <div className='d-flex'>
        <p>
          Suggested for you
        </p>
        <b className='ms-auto'>
          See all
        </b>
      </div>



      {Suggestions.length>0 ?(
    <div>
      {Suggestions.map((Suggestion,index)=>(
        <div className="my-1"key={index}>
          <div className='d-flex'>
            <img className='dp rounded-circle' src={Suggestion.profilePic} alt='profile pic'/>
            <h5>{Suggestion.username}</h5>
            <a className='text-primary ms-auto' onClick={()=>{HandleFollow(Suggestion.id,Suggestion.username)}}>Follow</a>
          </div>
          
        </div>
      ))}
      </div>
    ):(
      <div>
        Loading 
      </div>

    )}

</div>
     

    </div>
  )
}

export default Suggestions