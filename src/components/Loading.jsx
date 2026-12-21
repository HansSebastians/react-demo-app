import { Card, Skeleton } from "@mui/material"

export function Loading() {
    return (
        <div className="page-center">
            <Card className="card-box flex w-[min(600px,90%)] flex-col gap-4 p-8">
                <Skeleton animation="wave" height={40} width="80%" />
                <div>
                    <Skeleton animation="wave" />
                    <Skeleton animation="wave" />
                    <Skeleton animation="wave" width="60%" />
                </div>
                <Skeleton animation="wave" variant="rounded" width={80} height={36} />
            </Card>
        </div>
    )
}