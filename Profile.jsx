import React, { useEffect, useState } from 'react'
import axios from 'axios'


function Profile() {

  const [profile,setProfile] = useState(null);

  const [followers,setFollowers] = useState([]);

  const[unfollowed,setUnfollowed] = useState(0);

  useEffect(() =>{
    axios.get('http://localhost:5000/profile')
    .then(data => {setProfile(data.data);console.log(data)})
    .catch(err=>console.log(err))

    axios.get('http://localhost:5000/followers')
    .then(data =>setFollowers(data.data))
    .catch(err=> console.log(err))

  },[unfollowed])

  function HandleOnChange(e){
    setProfile(prev => ({
      ...prev,
      [e.target.name]:e.target.value
    }))

  }

  const HandleUpdate = async ()=>{
    axios.put('http://localhost:5000/profile',profile)
    .then(console.log("updated"))
    .catch(err=>console.log(err))

  }

  const handleUnfollow = async(id)=>{
    axios.delete(`http://localhost:5000/followers/${id}`)
    .then(alert('unfollowed'))
    .then(setUnfollowed(!unfollowed))
    .catch(err=>console.log(err))
  }



  return (
    <div className='m-5'>
      {profile ? (
        <div className='m-5'>
          <img src={profile.profilePic} className='profile rounded-circle'/>
          <h5>{profile.username}</h5>

        <input type='text'
        value={profile.username}
        name='username'
        className='form-control my-4'
        onChange={HandleOnChange}
        />
        <input type='text'
          name='profilePic'
          value={profile.profilePic}
          className='form-control'
          onChange={HandleOnChange}
        />

        <button className='btn btn-primary my-4'
        onClick={HandleUpdate}>
          Update
          </button>

          </div>
      ):(
        <div>Loading Profile</div>
      )}

      {followers.length >0 ?(
        followers.map(follower =>(
          <div key={follower.id} className='d-flex my-2'>
            {follower.username}
            <button className='btn btn-secondary ms-auto' onClick={()=>{handleUnfollow(follower.id)}}>unfollow</button>
            </div>
        ))
      ):(
        <div className='my-4'>Loading followers</div>
      )}


    </div>
  )
}

export default Profile