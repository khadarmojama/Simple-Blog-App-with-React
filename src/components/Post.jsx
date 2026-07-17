import { useContext } from "react";
import { PostContext, UserContext } from "../App";

const Post = ({image, content, date, user, id})=>{
    const [userValue] = useContext(UserContext)
    const {state, dispatch} = useContext(PostContext)
    let currentUser = userValue === user
    
    const handleDelete = ()=>{
        if(!window.confirm("Ma hubtaa inaad delete garaysid postigan")) return
        dispatch({type: "DELETE_POST", payload: {deletingPostId: id}})
    }

    return(
        <div style={{
            border: "2px solid black",
            borderRadius: "10px",
            margin: "10px 0",
            padding: "10px"
            

        }}>
            
            {image && <img src={URL.createObjectURL(image)} alt="" style={{width: 250}}/>}
            <p>{content}</p>
            {user && <p>
                Posted by: <span style={{color: currentUser && "green"}}>{user}</span> in <span>{date}</span>
            </p>}
            {currentUser && <button onClick={handleDelete}>Delete</button>}
        
        </div>
    )
}

export default Post