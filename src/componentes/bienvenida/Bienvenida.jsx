import logoLinkedin from '../../../public/linkedin-svg.svg';
import logoGitHub from '../../../public/github-svg.svg';
import logoDescargar from '../../../public/download-svg.svg';
import iconoPersona from '../../../public/person.svg';
import cv from '../../../public/Lucas_Bonggio_CV.pdf';

import VentanaContacto from '../Ventanas/VentanaContacto/VentanaContacto';

import './Bienvenida.css';
import { useState } from 'react';

function Bienvenida() {
    const [abrirVentanaContacto, setAbrirVentanaContacto] = useState(false);
    
    return ( 
        <div className="contenedor-bienvenida">
            <div className="contenedor-saludo">
                    <div className="saludo">
                                        <h2>
                        Soy Lucas Bonggio, un Desarrollador de Software con orientación al backend.
                    </h2>
                    <p>
                        Apasionado por crear soluciones eficientes y escalables, con foco en el diseño limpio y la lógica detrás de cada sistema. Siempre en evolución, buscando crecer con cada línea de código.
                    </p>
                </div>
                <div className="contenedor-links">
                    <a 
                        className='boton boton-link' 
                        href="https://www.linkedin.com/in/lucas-bonggio" 
                        target="_blank"
                        rel="noopener noreferrer"
                        title='Ir a mi Linkedin'>
                        <img className="img-link linkedin"  src={logoLinkedin} alt="Linkedin"/>
                    </a>
                    <a 
                        className='boton boton-link'
                        href="https://github.com/lucasBonggio"
                        target='_blank'
                        rel='nooponer nopeferrer'
                        title='Ir a mi GitHub'>
                        <img className="img-link github" src={logoGitHub} alt="GitHub"/>
                    </a>
                    <a 
                        className='boton boton-link'
                        href={cv}
                        download
                        title='Descargar mi Curriculum'>
                        <img className="img-link descargar" src={logoDescargar} alt="Curriculum"/>
                    </a>

                    <button onClick={() => setAbrirVentanaContacto(true)}
                            className='boton boton-contacto'>CONTÁCTAME</button>

                    {abrirVentanaContacto && (
                        <VentanaContacto cerrar={() => setAbrirVentanaContacto(false)} />
                    )}
                </div>
            </div>
            <div className="contenedor-perfil">
                <img className="icono-persona" src={iconoPersona} alt="" />
            </div>
        </div>    
    );
}

export default Bienvenida;