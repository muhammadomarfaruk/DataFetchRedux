import axios from "axios";
// const but="http://localhost:3001/"
const but="https://jsonplaceholder.typicode.com/posts"

export const Data=()=>axios.get(but)
