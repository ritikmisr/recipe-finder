import React, { useState } from 'react'; 

const Likes = () => {
    const [like, setLike] = useState(false);
    return (
        <React.Fragment>
        {like ?
            <span onClick={()=>setLike(!like)} style={{fontSize: "22px"}}>❤️</span>:
            <span onClick={()=>setLike(!like)}>&#x2661;</span>
        }
        </React.Fragment>
    )
}

export default Likes;