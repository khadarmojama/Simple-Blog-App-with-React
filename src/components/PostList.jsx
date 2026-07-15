import Post from "./Post"
import { useContext } from "react"
import { PostContext, UserContext } from "../App"

const PostList = ()=>{
    const {state} = useContext(PostContext)
    
    return(
        state.posts.map((post, index)=>(
            <Post {...post} key={index}/>
        ))
)
}

export default PostList