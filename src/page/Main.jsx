import { useEffect, useState } from "react";
import { getData } from "../service/api";
import { ListTable } from "../components/table";
import { useDebounce } from "../hooks/debounce";
import { useParams, useNavigate } from "react-router-dom";
import { decode } from "../service/security";
import { Card, TextField } from "@mui/material";

export function Main() {
    const { key } = useParams()
    const navigate = useNavigate();
    const [dataFromAPI, setDataFromAPI] = useState([]);
    const [userInput, setUserInput] = useState('')
    const debounceInput = useDebounce(userInput);

    useEffect(() => {
        decode(key).catch(() => navigate('/'));
        getData().then(setDataFromAPI);
    }, [key]);

    return (
    <div className="fixed inset-0 flex p-4">
        <Card className="card-box flex min-h-0 w-full flex-col gap-4 p-4">
            <div className="flex justify-end">
                <TextField
                    size="small"
                    value={userInput}
                    placeholder="Search by title"
                    onChange={(event) => setUserInput(event.target.value)}
                />
            </div>
            <ListTable data={dataFromAPI} selected={debounceInput} />
        </Card>
    </div>
)
}