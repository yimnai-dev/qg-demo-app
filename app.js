import express from "express"

const app = express()
app.disable("x-powered-by")
app.get("/", (_request, response) => response.json({ service: "qg-demo-app" }))
app.listen(Number(process.env.PORT ?? 3000))

import crypto from 'node:crypto'
const alg = 'RSA-SHA256'; crypto.createSign(alg)
