import express from 'express';
import router_notas from './Routes/notas_routes.js'
import router_user from './Routes/user_routes.js'
import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cors())
app.use("/notas", router_notas)
app.use("/user", router_user)

app.listen(3000);

