import Post from "./Post"
import { useContext } from "react"
import { PostContext, UserContext } from "../App"

const PostList = ()=>{
    const {state} = useContext(PostContext)
    
    return(
        state.posts.map((post, index)=>(
            <div style={{
            
            }}>
                <Post {...post} key={index}/>
            </div>
        ))
)
}

export default PostList