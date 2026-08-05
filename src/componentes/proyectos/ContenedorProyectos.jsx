import Proyecto from "./Proyecto";
import './ContenedorProyectos.css';


function ContenedorProyectos() {
    return (
        <div className="contenedor-proyectos">
            <h3>PROYECTOS</h3>
            <div className="proyectos">
                <Proyecto 
                            titulo={"TallerOS DEMO"}
                            contexto={"Aplicación web full stack para la gestión integral de órdenes de reparación de un servicio técnico de televisores." }
                            linkRepo={"https://github.com/lucasBonggio/talleros-back-end.git"}
                            linkProyecto={"https://demo-talleros.vercel.app/"}/>
                <Proyecto   
                            titulo={"Recordario"} 
                            contexto={"Con Recordario podés repasar tus lecturas o tu estudio."} 
                            linkRepo={"https://github.com/lucasBonggio/recordario-backend.git"}
                            linkProyecto={"https://recordario.vercel.app/"} />
            </div>
        </div>

    );
}

export default ContenedorProyectos;