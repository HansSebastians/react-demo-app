import { Button, Card, TextField } from "@mui/material"
import fuji from "../assets/fuji.png"
import { useState } from "react"
import { useDebounce } from "../hooks/debounce";
import { useNavigate } from "react-router-dom";
import { encode } from "../service/security";
import { validatePhone } from "../utils/validatePhone";

export function Login() {
    const navigate = useNavigate()
    const [phoneNumber, setPhoneNumber] = useState('');
    const [error, setError] = useState('');
    const debounceInput = useDebounce(phoneNumber);

    function handleLogin(value) {
        setPhoneNumber(value)
        setError('')
    }

    async function onSubmitLogin() {
        const message = validatePhone(debounceInput)
        setError(message)
        if (message) return

        const token = await encode(debounceInput)
        navigate(`/main/${token}`)
    }

    return (
        <div className="page-center">
            <Card className="card-box flex w-[90%] md:h-3/4 md:w-3/5">
                <div className="flex flex-1 flex-col justify-center gap-4 px-6 py-10 md:px-12">
                    <TextField
                        label="Phone Numbers"
                        type="tel"
                        placeholder="+254712345678"
                        fullWidth
                        onChange={(e) => handleLogin(e.target.value)}
                        error={Boolean(error)}
                        helperText={error}
                    />
                    <Button
                        variant="contained"
                        size="large"
                        fullWidth
                        className="btn-primary"
                        disabled={phoneNumber !== debounceInput}
                        onClick={onSubmitLogin}
                    >
                        Login
                    </Button>
                </div>
                <div className="m-[15px] hidden flex-1 md:block">
                    <div
                        className="h-full rounded-r-[20px] bg-cover bg-center"
                        style={{ backgroundImage: `url(${fuji})` }}
                    ></div>
                </div>
            </Card>
        </div>
    )
}