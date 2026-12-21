import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { getDetailById } from "../service/api.js"
import { useNavigate } from "react-router";
import { Button, Card } from "@mui/material"
import { Loading } from "../components/Loading.jsx";

export function Detail() {
    const { id } = useParams()
    const [post, setPost] = useState(null)

    const navigate = useNavigate();

    useEffect(() => {
        getDetailById(id).then(setPost)
    }, [id])

    if (!post) return <Loading />

    return (
        <div className="page-center">
            <Card className="card-box flex w-[min(600px,90%)] flex-col gap-4 p-8">
                <h2 className="text-xl font-bold capitalize">{post.title}</h2>
                <p className="text-gray-600">{post.body}</p>
                <Button variant="contained" className="btn-primary self-start" onClick={() => navigate(-1)}>
                    Back
                </Button>
            </Card>
        </div>
    )
}