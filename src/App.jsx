import { useEffect, useState, createContext, useContext, useReducer } from "react"

import Login from "./components/Login"
import Header from "./components/Header"
import CreatePost from "./components/CreatePost"
import PostList from "./components/PostList"
import PostReducer from "./PostReducer"

export const UserContext = createContext()
export const PostContext = createContext({
    posts: []
})



const App = ()=>{
    const [user, setUser] = useState("Khadar")
    const [posts, setPosts] = useState([])
    const initialPostContext = useContext(PostContext)
    const [state, dispatch] = useReducer(PostReducer, initialPostContext)


    useEffect( ()=>{
        document.title = user? `Dashboard`: "Login"
    }, [user])

    if(!user) return <Login setUser={setUser}/>

   

    return(
    <div>
        <PostContext.Provider value={{state, dispatch}}>
            <UserContext.Provider value={[user, setUser]}>
                <Header/>
                <CreatePost/>
                <PostList/>
            </UserContext.Provider>
        </PostContext.Provider>
        
        
    </div>
    ) 
}

export default App