import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

import story1 from './assets/story1.png';
import story2 from './assets/story2.png';
import story3 from './assets/story3.jpg';

const imageMap = {
  'story1.png': story1,
  'story2.png': story2,
  'story3.jpg': story3
};

function ViewStory() {
  const { id, tot } = useParams();
  const [story, setStory] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
  fetch(`http://localhost:5000/story/${id}`)
    .then(res => res.json())
    .then(data => setStory(data))
    .catch(err => console.log(err));
}, [id]);




    if(id>tot || id <= 0){
      navigate('/');
    }
  return (
    <div>
      {story ?
        <div className='d-flex justify-content-center align-items-center'>
          <Link to={`/story/${Number(id) - 1}/${tot}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
          <img className='vh-100' src={imageMap[story.imageUrl]} alt='story' />
          <Link to={`/story/${Number(id) +1}/${tot}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
        </div> : <div>Loading</div>}
    </div>
  )
}

export default ViewStory
