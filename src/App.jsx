import Bienvenida from "./componentes/bienvenida/Bienvenida";
import SobreMi from "./componentes/sobre-mi/SobreMi";
import ContenedorProyectos from "./componentes/proyectos/ContenedorProyectos";

import './App.css'

function App() {
    return ( 
        <div className="contenedor-app">
            <Bienvenida />
            <SobreMi/>
            <ContenedorProyectos />
        </div>        
    );
}

export default App;
