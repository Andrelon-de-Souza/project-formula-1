import fastify from "fastify";
import cors from "@fastify/cors";
import { StatusCode } from "./utils/status-code";
import { ContentType } from "./utils/content-type";
import { Routes } from "./routes/routes";

const server = fastify({logger: true});

server.register(cors, {
    origin: "*",
});

const teams = [
    { id: 1, name: "McLaren", base: "United Kingdom" },
    { id: 2, name: "Mercedes", base: "Brackley, United Kingdom" }, 
    { id: 3, name: "Red Bull Rancing", base: "Milton Keynes, United Kingdom" }, 
]

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
    { id: 2, name: "Lewis Hamilton", team: "Ferrari" },
    { id: 3, name: "Lando Norris", team: "McLaren" },
]

server.get(Routes.TEAMS, async(req, res) => {
    res.type(ContentType.JSON).code(StatusCode.OK);

    return { teams };
});

server.get(Routes.DRIVERS, async(req, res) =>{
    res.type(ContentType.JSON).code(StatusCode.OK);

    return { drivers };
});

interface DriverParams {
    id: string
}

server.get<{Params: DriverParams}>(Routes.DRIVER_ID, async(req, res) =>{
    const id = parseInt(req.params.id);
    const driver = drivers.find(d => d.id === id);

    if(!driver) {
    res.type(ContentType.JSON).code(StatusCode.NOT_FOUND);

    return { message: "Driver Not Found"}
    } else {
        res.type(ContentType.JSON).code(StatusCode.OK);

        return { driver };
    }
});

server.get<{Params: DriverParams}>(Routes.TEAM_ID, async(req, res) =>{
    const id = parseInt(req.params.id);
    const team = teams.find(t => t.id === id);
    
    if(!team) {
        res.type(ContentType.JSON).code(StatusCode.NOT_FOUND);

        return { message: "Driver Not Found"};
    } else {
        res.type(ContentType.JSON).code(StatusCode.OK);

        return { team };
    }
});


server.listen({port: 3333}, () =>{
    console.log("Server init!");
    
})