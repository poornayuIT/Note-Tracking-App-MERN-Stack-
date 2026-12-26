import axios from "axios"

const Backend_URL = axios.create({
    baseURL: "http://localhost:4500/api/v1/noteapp/"
})

export default Backend_URL 